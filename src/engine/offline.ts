import type { BracketDoc, Match } from '../types';
import { refreshBracket } from './advance';

// 斷線計分：比分先存在這支手機，連線後再跟雲端的最新版合併（以「場次」為單位的三方合併）。

/** 已送出但不確定有沒有成功的內容：場次 id → 送過的比分內容。 */
export type SentContent = Record<string, string[]>;

export interface PendingBracket {
  /** 開始離線修改時的雲端版本。 */
  base: BracketDoc;
  /** 這支手機上的最新版本。 */
  local: BracketDoc;
  arenaCount: number;
  since: number;
  sent: SentContent;
}

export type MergeConflict =
  /** 賽程被刪除或重新抽籤，本機的比分對不上了。 */
  | { kind: 'regenerated' }
  /** 同一場兩邊都改了，或前面的結果不同導致後面場次的選手不一樣。 */
  | { kind: 'matches'; matchIds: string[] };

export type MergeResult = { bracket: BracketDoc; conflict?: undefined } | { bracket?: undefined; conflict: MergeConflict };

/** 固定 key 順序、略過 undefined（Firestore 讀回來的 key 順序與寫入時不同）。 */
export function stableJson(v: unknown): string {
  if (Array.isArray(v)) return `[${v.map(stableJson).join(',')}]`;
  if (v && typeof v === 'object') {
    const o = v as Record<string, unknown>;
    return `{${Object.keys(o)
      .filter((k) => o[k] !== undefined)
      .sort()
      .map((k) => `${JSON.stringify(k)}:${stableJson(o[k])}`)
      .join(',')}}`;
  }
  return JSON.stringify(v) ?? 'null';
}

/** 一場裡由主辦輸入的內容；排到哪個盤、是否輪到等由程式推導的欄位不算。 */
export function matchContent(m: Match): string {
  return stableJson({
    battles: m.battles,
    p1Score: m.p1Score,
    p2Score: m.p2Score,
    manualScore: !!m.manualScore,
    p1Deck: m.p1Deck,
    p2Deck: m.p2Deck,
    done: m.status === 'done',
    winner: m.winner,
  });
}

const hasScore = (m: Match) => m.battles.length > 0 || !!m.manualScore;

/** 記下這次要送出的內容（只記跟 base 不同的場次）。 */
export function recordSent(p: PendingBracket): SentContent {
  const base = new Map(p.base.matches.map((m) => [m.id, matchContent(m)]));
  const sent: SentContent = { ...p.sent };
  for (const m of p.local.matches) {
    const c = matchContent(m);
    if (c !== base.get(m.id) && !sent[m.id]?.includes(c)) sent[m.id] = [...(sent[m.id] ?? []), c];
  }
  return sent;
}

/** 還沒送出的場次數（輪空不算）。 */
export function pendingMatchCount(p: PendingBracket): number {
  const base = new Map(p.base.matches.map((m) => [m.id, matchContent(m)]));
  return p.local.matches.filter((m) => !m.isBye && matchContent(m) !== base.get(m.id)).length;
}

/**
 * 把本機的修改套到雲端最新版。
 * preferLocal：主辦在衝突時選了「用這支手機的比分」。
 */
export function mergePending(p: Omit<PendingBracket, 'since'>, server: BracketDoc | null, preferLocal = false): MergeResult {
  const { base, local, arenaCount, sent } = p;
  if (!server || server.generatedAt !== base.generatedAt) return { conflict: { kind: 'regenerated' } };
  if (server.version === base.version) return { bracket: local };

  const baseById = new Map(base.matches.map((m) => [m.id, m]));
  const localById = new Map(local.matches.map((m) => [m.id, m]));
  const conflicts = new Set<string>();
  const mine = new Set<string>();

  const matches = server.matches.map((s) => {
    const l = localById.get(s.id);
    const b = baseById.get(s.id);
    if (!l || !b || s.isBye) return { ...s };
    const [sc, lc, bc] = [matchContent(s), matchContent(l), matchContent(b)];
    if (sc === lc) return { ...s };
    // 雲端的內容是這支手機之前送的（當時沒收到成功回覆）→ 以本機較新的為準
    const serverIsMine = !!sent[s.id]?.includes(sc);
    if (lc === bc && !serverIsMine) return { ...s };
    if (sc !== bc && !serverIsMine && !preferLocal) conflicts.add(s.id);
    mine.add(s.id);
    return { ...l };
  });
  if (conflicts.size) return { conflict: { kind: 'matches', matchIds: [...conflicts] } };

  // 本機打到一半的場次，可能跟雲端自動帶出、還沒開打的場次搶同一個盤或同一位選手 → 讓出沒開打的
  const playing = matches.filter((m) => m.status === 'live' && hasScore(m));
  for (const m of matches) {
    if (m.status !== 'live' || hasScore(m)) continue;
    if (playing.some((x) => x.arena === m.arena || [x.p1, x.p2].some((id) => id === m.p1 || id === m.p2))) m.status = 'pending';
  }
  // 兩支手機各自打的場次剛好記成同一個盤
  const used = new Set<number | undefined>();
  for (const m of [...playing].sort((a, b) => Number(mine.has(a.id)) - Number(mine.has(b.id)))) {
    if (used.has(m.arena)) {
      let arena = 1;
      while (used.has(arena) || playing.some((x) => x !== m && x.arena === arena)) arena++;
      m.arena = arena;
    }
    used.add(m.arena);
  }

  const manualOrder = { ...(server.manualOrder ?? {}) };
  for (const [gid, order] of Object.entries(local.manualOrder ?? {})) {
    if (stableJson(order) !== stableJson(base.manualOrder?.[gid])) manualOrder[gid] = order;
  }
  const countdownAt = Math.max(server.countdownAt ?? 0, local.countdownAt ?? 0);
  const scored = new Map(matches.filter((m) => !m.isBye && (hasScore(m) || m.status === 'done')).map((m) => [m.id, matchContent(m)]));
  const merged = refreshBracket(
    {
      ...server,
      matches,
      ...(Object.keys(manualOrder).length ? { manualOrder } : {}),
      ...(countdownAt ? { countdownAt } : {}),
    },
    arenaCount,
  );
  // 重新計算晉級後，有比分的淘汰賽被清空 = 兩邊對「誰晉級」的結果不同
  if (!preferLocal) {
    const lost = merged.matches.filter((m) => scored.has(m.id) && matchContent(m) !== scored.get(m.id)).map((m) => m.id);
    if (lost.length) return { conflict: { kind: 'matches', matchIds: lost } };
  }
  return { bracket: merged };
}
