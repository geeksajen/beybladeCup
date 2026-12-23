import { describe, expect, it } from 'vitest';
import { refreshBracket } from '../src/engine/advance';
import { turnAlert } from '../src/engine/player';
import { mergePending, pendingMatchCount, recordSent, stableJson, type PendingBracket } from '../src/engine/offline';
import { generateBracket } from '../src/engine/scheduler';
import { addBattle, finalizeMatch, undoBattle } from '../src/engine/scoring';
import { DEFAULT_RULES } from '../src/lib/defaults';
import type { BracketDoc, Match } from '../src/types';

const ids = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const start = (arenaCount = 1): BracketDoc => ({
  ...generateBracket(ids, { format: 'groupsThenKnockout', groupCount: 2, advancePerGroup: 2 }, { arenaCount, thirdPlaceMatch: true, rng: () => 0.5, now: 1 }),
  version: 1,
});
const edit = (b: BracketDoc, id: string, fn: (m: Match) => Match, arenas = 1) =>
  refreshBracket({ ...b, matches: b.matches.map((m) => (m.id === id ? fn(m) : m)) }, arenas);
const hit = (side: 'p1' | 'p2', at: number) => (m: Match) => addBattle(m, { winner: side, finish: 'xtreme', at }, DEFAULT_RULES);
const win = (side: 'p1' | 'p2') => (m: Match) => finalizeMatch(hit(side, 2)(hit(side, 1)(m)), DEFAULT_RULES);
const remote = (b: BracketDoc): BracketDoc => ({ ...b, version: b.version + 1 });
const pend = (base: BracketDoc, local: BracketDoc, arenaCount = 1): PendingBracket => ({ base, local, arenaCount, since: 0, sent: {} });
const get = (b: BracketDoc | undefined, id: string) => b!.matches.find((m) => m.id === id)!;

describe('offline merge', () => {
  it('雲端沒變：直接用本機版本', () => {
    const base = start();
    const local = edit(base, base.currentMatchIds[0], win('p1'));
    expect(mergePending(pend(base, local), base).bracket).toBe(local);
    expect(pendingMatchCount(pend(base, local))).toBe(1);
  });

  it('兩支手機改不同場：都保留，且同一個盤只有一場', () => {
    const base = start(2);
    const [m1, m2] = base.currentMatchIds;
    const local = edit(base, m1, win('p1'), 2);
    const server = remote(edit(base, m2, win('p2'), 2));
    const r = mergePending(pend(base, local, 2), server).bracket;
    expect(get(r, m1).status).toBe('done');
    expect(get(r, m2).status).toBe('done');
    const live = r!.matches.filter((m) => m.status === 'live');
    expect(live).toHaveLength(2);
    expect(new Set(live.map((m) => m.arena)).size).toBe(2);
    expect(new Set(live.flatMap((m) => [m.p1, m.p2])).size).toBe(4);
  });

  it('同一場比分不同：衝突；選本機後以本機為準', () => {
    const base = start();
    const id = base.currentMatchIds[0];
    const p = pend(base, edit(base, id, win('p1')));
    const server = remote(edit(base, id, hit('p2', 9)));
    expect(mergePending(p, server).conflict).toEqual({ kind: 'matches', matchIds: [id] });
    expect(get(mergePending(p, server, true).bracket, id).winner).toBe(get(base, id).p1);
  });

  it('上次其實已送出但沒收到回覆：之後加一局或撤銷都不算衝突', () => {
    const base = start();
    const id = base.currentMatchIds[0];
    const first = edit(base, id, hit('p1', 1));
    const p = { ...pend(base, first), sent: recordSent(pend(base, first)) };
    const server = remote(first);
    const more = mergePending({ ...p, local: edit(first, id, hit('p2', 2)) }, server).bracket;
    expect(get(more, id).battles).toHaveLength(2);
    const undone = mergePending({ ...p, local: edit(first, id, (m) => undoBattle(m, DEFAULT_RULES)) }, server).bracket;
    expect(get(undone, id).battles).toHaveLength(0);
  });

  it('賽程被重抽或刪除：衝突', () => {
    const base = start();
    const p = pend(base, edit(base, base.currentMatchIds[0], win('p1')));
    expect(mergePending(p, null).conflict).toEqual({ kind: 'regenerated' });
    expect(mergePending(p, { ...base, generatedAt: 2 }).conflict).toEqual({ kind: 'regenerated' });
  });

  it('晉級的人不同、會清掉已有比分的淘汰賽時：衝突而不是默默清空', () => {
    let base = start();
    for (const m of base.matches.filter((x) => x.stage === 'group')) base = edit(base, m.id, win(m.p1! < m.p2! ? 'p1' : 'p2'));
    const sf = base.matches.find((m) => m.id.startsWith('KO-SF') && m.p1 && m.p2)!;
    const local = edit(base, sf.id, win('p1'));
    const winner = base.matches.find((m) => m.stage === 'group' && m.winner === sf.p1)!.groupId!;
    let server = base;
    for (const m of base.matches.filter((x) => x.groupId === winner && x.stage === 'group'))
      server = edit(server, m.id, (x) => ({ ...x, battles: [], p1Score: 0, p2Score: 0, status: 'live', winner: undefined }));
    for (const m of base.matches.filter((x) => x.groupId === winner && x.stage === 'group')) server = edit(server, m.id, win(m.p1! < m.p2! ? 'p2' : 'p1'));
    const r = mergePending(pend(base, local), remote(server));
    expect(r.conflict).toEqual({ kind: 'matches', matchIds: [sf.id] });
  });

  it('stableJson 不受 key 順序與 undefined 影響', () => {
    expect(stableJson({ b: 1, a: undefined, c: [{ y: 1, x: 2 }] })).toBe(stableJson({ c: [{ x: 2, y: 1 }], b: 1 }));
  });
});

describe('turnAlert', () => {
  it('下一場 → 上場 → 開打後不再提醒，每個階段的 key 不同', () => {
    let b = start();
    const [m1, m2] = [...b.matches].sort((x, y) => x.order - y.order);
    const next = turnAlert(b, m2.p1!, DEFAULT_RULES);
    expect(next).toMatchObject({ kind: 'next' });
    b = edit(b, m1.id, win('p1'));
    const live = turnAlert(b, m2.p1!, DEFAULT_RULES);
    expect(live).toMatchObject({ kind: 'live' });
    expect(live!.key).not.toBe(next!.key);
    expect(turnAlert(edit(b, m2.id, hit('p1', 1)), m2.p1!, DEFAULT_RULES)).toBeUndefined();
  });
});
