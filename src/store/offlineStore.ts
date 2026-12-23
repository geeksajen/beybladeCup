import { mergePending, pendingMatchCount, recordSent, stableJson, type MergeConflict, type PendingBracket } from '../engine/offline';
import type { BracketDoc } from '../types';
import type { EventStore, RemoteStore, SyncState } from './types';

const KEY = 'beybladeCup:pendingBracket';
const RETRY_MS = 5000;
/** 有 Wi-Fi 但沒有網路時，送出可能一直沒有回應。 */
const SEND_TIMEOUT_MS = 12000;

const OFFLINE_CODES = ['unavailable', 'deadline-exceeded', 'auth/network-request-failed'];

class ConflictError extends Error {
  constructor(readonly conflict: MergeConflict) {
    super('conflict');
  }
}
class StaleError extends Error {}

function load(): PendingBracket | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as PendingBracket) : null;
  } catch {
    return null;
  }
}

/**
 * 在原本的 store 外面加一層「先存手機、再送雲端」：
 * 計分（scoreBracket）立刻套用在畫面上並存進 localStorage，背景送出；斷線就保留，連線後自動補送。
 */
export function withOfflineScoring(remote: RemoteStore): EventStore {
  let pending = load();
  /** undefined = 還沒收到雲端資料 */
  let server: BracketDoc | null | undefined;
  let conflict: MergeConflict | undefined;
  let error: string | undefined;
  let offline = false;
  let attempt = 0;
  let sending: Promise<void> | undefined;
  let retry: ReturnType<typeof setTimeout> | undefined;

  const bracketSubs = new Set<(b: BracketDoc | null) => void>();
  const syncSubs = new Set<(s: SyncState) => void>();

  const syncState = (): SyncState =>
    pending
      ? { pending: true, matchCount: pendingMatchCount(pending), since: pending.since, offline, conflict, error }
      : { pending: false, matchCount: 0, offline: false };

  const emit = () => {
    const shown = pending ? pending.local : server;
    if (shown !== undefined) bracketSubs.forEach((cb) => cb(shown));
    const s = syncState();
    syncSubs.forEach((cb) => cb(s));
  };

  const save = (p: PendingBracket | null) => {
    pending = p;
    try {
      if (p) localStorage.setItem(KEY, JSON.stringify(p));
      else localStorage.removeItem(KEY);
    } catch {
      // 存不進去時仍保留在記憶體，只是重新整理會遺失
    }
  };

  const receive = (b: BracketDoc | null) => {
    // 送出成功後，較舊的快照可能晚到，不要讓比分倒退
    if (b && server && b.generatedAt === server.generatedAt && b.version < server.version) return;
    server = b;
  };

  const scheduleRetry = () => {
    clearTimeout(retry);
    if (pending && !conflict) retry = setTimeout(() => void flush(), RETRY_MS);
  };

  const send = async (preferLocal: boolean) => {
    const token = ++attempt;
    let used: BracketDoc | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      const saved = await Promise.race([
        remote.mutateBracket((cur) => {
          // 逾時後又重送時，舊的那次不可以再寫入
          if (token !== attempt || !pending) throw new StaleError();
          const r = mergePending(pending, cur, preferLocal);
          if (r.conflict) throw new ConflictError(r.conflict);
          used = pending.local;
          save({ ...pending, sent: recordSent(pending) });
          return r.bracket;
        }),
        new Promise<never>((_, reject) => {
          timer = setTimeout(() => reject(Object.assign(new Error('timeout'), { code: 'unavailable' })), SEND_TIMEOUT_MS);
        }),
      ]);
      receive(saved);
      offline = false;
      error = undefined;
      conflict = undefined;
      if (pending && saved && used) {
        if (stableJson(pending.local) === stableJson(used)) save(null);
        else {
          // 送出期間又記了新的一局：以剛存好的版本為新的起點
          const next = mergePending({ base: used, local: pending.local, arenaCount: pending.arenaCount, sent: {} }, { ...saved, version: -1 }, true);
          save(next.bracket ? { ...pending, base: saved, local: { ...next.bracket, version: saved.version }, since: Date.now(), sent: {} } : null);
        }
      }
    } catch (err) {
      if (err instanceof StaleError) return;
      if (err instanceof ConflictError) {
        conflict = err.conflict;
        offline = false;
        error = undefined;
      } else {
        const e = err as { code?: string; message?: string };
        offline = OFFLINE_CODES.includes(e.code ?? '') || (typeof navigator !== 'undefined' && navigator.onLine === false);
        error = offline ? undefined : (e.message ?? String(err));
      }
    } finally {
      clearTimeout(timer);
    }
  };

  const flush = async (preferLocal = false): Promise<void> => {
    if (sending) await sending;
    if (sending) return sending;
    if (!pending || (conflict && !preferLocal)) return;
    clearTimeout(retry);
    sending = send(preferLocal).finally(() => {
      sending = undefined;
    });
    await sending;
    emit();
    // 送出期間又有新的一局且網路正常 → 馬上再送
    if (pending && !conflict && !offline && !error) void flush();
    else scheduleRetry();
  };

  if (typeof window !== 'undefined') {
    window.addEventListener('online', () => void flush());
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') void flush();
    });
    window.addEventListener('storage', (e) => {
      if (e.key !== KEY) return;
      pending = load();
      if (!pending) conflict = undefined;
      emit();
    });
  }
  if (pending) void flush();

  return {
    ...remote,

    subscribeBracket(cb, onError) {
      bracketSubs.add(cb);
      if (pending) cb(pending.local);
      const unsub = remote.subscribeBracket((b) => {
        receive(b);
        emit();
        if (pending && offline) void flush();
      }, onError);
      return () => {
        bracketSubs.delete(cb);
        unsub();
      };
    },

    subscribeSync(cb) {
      syncSubs.add(cb);
      cb(syncState());
      return () => syncSubs.delete(cb);
    },

    scoreBracket(fn, arenaCount) {
      if (conflict) throw new Error('請先處理上方的比分衝突');
      const cur = pending ? pending.local : server;
      if (!cur) throw new Error('還沒有賽程');
      const next = fn(cur);
      if (stableJson(next) === stableJson(cur)) return;
      save(pending ? { ...pending, local: next, arenaCount } : { base: cur, local: next, arenaCount, since: Date.now(), sent: {} });
      emit();
      if (!sending) void flush();
    },

    async resolveConflict(choice) {
      if (choice === 'local') return flush(true);
      attempt++;
      conflict = undefined;
      error = undefined;
      save(null);
      emit();
    },

    async mutateBracket(fn) {
      // 抽籤、頒獎等操作要以最新比分為準：先把手機上的比分送完
      if (pending) await flush();
      if (pending) throw new Error('手機上還有比分沒送出，請等網路恢復、送出後再操作');
      const saved = await remote.mutateBracket(fn);
      if (saved === null) server = null;
      else receive(saved);
      emit();
      return saved;
    },
  };
}
