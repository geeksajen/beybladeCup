import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { refreshBracket } from '../src/engine/advance';
import { generateBracket } from '../src/engine/scheduler';
import { addBattle } from '../src/engine/scoring';
import { DEFAULT_RULES } from '../src/lib/defaults';
import { withOfflineScoring } from '../src/store/offlineStore';
import type { RemoteStore, SyncState } from '../src/store/types';
import type { BracketDoc } from '../src/types';

/** 模擬雲端：online = 正常；offline = 立刻失敗；lost = 有寫入但回覆遺失。 */
function fakeRemote() {
  const r = {
    mode: 'online' as 'online' | 'offline' | 'lost',
    doc: { ...generateBracket(['a', 'b', 'c', 'd'], { format: 'roundRobin' }, { arenaCount: 1, thirdPlaceMatch: false, now: 1 }), version: 1 } as BracketDoc | null,
    writes: 0,
    subs: [] as ((b: BracketDoc | null) => void)[],
    store: {} as RemoteStore,
  };
  const fail = () => Object.assign(new Error('offline'), { code: 'unavailable' });
  r.store = {
    subscribeBracket(cb: (b: BracketDoc | null) => void) {
      r.subs.push(cb);
      cb(r.doc);
      return () => undefined;
    },
    async mutateBracket(fn: (b: BracketDoc | null) => BracketDoc | null) {
      await new Promise((res) => setTimeout(res, 50));
      if (r.mode === 'offline') throw fail();
      const next = fn(r.doc);
      r.doc = next && { ...next, version: (r.doc?.version ?? 0) + 1 };
      r.writes++;
      if (r.mode === 'lost') throw fail();
      return r.doc;
    },
  } as unknown as RemoteStore;
  return r;
}

const storage = new Map<string, string>();
beforeEach(() => {
  vi.useFakeTimers();
  storage.clear();
  vi.stubGlobal('localStorage', {
    getItem: (k: string) => storage.get(k) ?? null,
    setItem: (k: string, v: string) => void storage.set(k, v),
    removeItem: (k: string) => void storage.delete(k),
  });
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

function open(remote: ReturnType<typeof fakeRemote>) {
  const store = withOfflineScoring(remote.store);
  const seen: { bracket?: BracketDoc | null; sync?: SyncState } = {};
  store.subscribeBracket((b) => (seen.bracket = b), () => undefined);
  store.subscribeSync((s) => (seen.sync = s));
  let at = 0;
  const hit = () =>
    store.scoreBracket((b) => {
      const id = b.currentMatchIds[0];
      return refreshBracket({ ...b, matches: b.matches.map((m) => (m.id === id ? addBattle(m, { winner: 'p1', finish: 'spin', at: ++at }, DEFAULT_RULES) : m)) }, 1);
    }, 1);
  const battles = (b?: BracketDoc | null) => b!.matches.find((m) => m.id === b!.currentMatchIds[0])!.battles.length;
  return { store, seen, hit, battles };
}

describe('withOfflineScoring', () => {
  it('連線正常：畫面立刻更新，背景送出後清空', async () => {
    const r = fakeRemote();
    const { seen, hit, battles } = open(r);
    hit();
    expect(battles(seen.bracket)).toBe(1);
    await vi.advanceTimersByTimeAsync(100);
    expect(battles(r.doc)).toBe(1);
    expect(seen.sync?.pending).toBe(false);
    expect(storage.size).toBe(0);
  });

  it('送出途中又記一局：兩局都送到、不重複', async () => {
    const r = fakeRemote();
    const { seen, hit, battles } = open(r);
    hit();
    await vi.advanceTimersByTimeAsync(10);
    hit();
    await vi.advanceTimersByTimeAsync(300);
    expect(battles(r.doc)).toBe(2);
    expect(seen.sync?.pending).toBe(false);
  });

  it('斷線：可以連續計分，重新整理後仍在，連線後自動補送', async () => {
    const r = fakeRemote();
    r.mode = 'offline';
    const a = open(r);
    a.hit();
    a.hit();
    await vi.advanceTimersByTimeAsync(100);
    expect(a.seen.sync).toMatchObject({ pending: true, offline: true, matchCount: 1 });
    expect(a.battles(r.doc)).toBe(0);
    const b = open(r);
    expect(b.battles(b.seen.bracket)).toBe(2);
    r.mode = 'online';
    await vi.advanceTimersByTimeAsync(6000);
    expect(b.battles(r.doc)).toBe(2);
    expect(b.seen.sync?.pending).toBe(false);
  });

  it('有寫入但回覆遺失：之後補送不會衝突或重複', async () => {
    const r = fakeRemote();
    r.mode = 'lost';
    const { seen, hit, battles } = open(r);
    hit();
    await vi.advanceTimersByTimeAsync(100);
    hit();
    r.mode = 'online';
    await vi.advanceTimersByTimeAsync(6000);
    expect(battles(r.doc)).toBe(2);
    expect(seen.sync).toMatchObject({ pending: false });
  });

  it('還有比分沒送出時，不能抽籤或頒獎', async () => {
    const r = fakeRemote();
    r.mode = 'offline';
    const { store, hit } = open(r);
    hit();
    const p = expect(store.mutateBracket(() => null)).rejects.toThrow('還有比分沒送出');
    await vi.advanceTimersByTimeAsync(500);
    await p;
    expect(r.doc).not.toBeNull();
  });

  it('衝突：選雲端會放棄本機，選本機會覆蓋', async () => {
    for (const choice of ['server', 'local'] as const) {
      storage.clear();
      const r = fakeRemote();
      r.mode = 'offline';
      const { store, seen, hit, battles } = open(r);
      hit();
      await vi.advanceTimersByTimeAsync(100);
      const id = r.doc!.currentMatchIds[0];
      r.doc = { ...r.doc!, version: 5, matches: r.doc!.matches.map((m) => (m.id === id ? addBattle(m, { winner: 'p2', finish: 'xtreme', at: 99 }, DEFAULT_RULES) : m)) };
      r.subs.forEach((cb) => cb(r.doc));
      r.mode = 'online';
      await vi.advanceTimersByTimeAsync(6000);
      expect(seen.sync?.conflict).toEqual({ kind: 'matches', matchIds: [id] });
      void store.resolveConflict(choice);
      await vi.advanceTimersByTimeAsync(500);
      expect(seen.sync?.pending).toBe(false);
      expect(battles(seen.bracket)).toBe(1);
      const m = seen.bracket!.matches.find((x) => x.id === id)!;
      expect(m.battles[0].winner).toBe(choice === 'local' ? 'p1' : 'p2');
      expect(battles(r.doc)).toBe(1);
    }
  });
});
