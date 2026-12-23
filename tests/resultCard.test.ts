import { describe, expect, it } from 'vitest';
import { playerHonors, resultsCardData } from '../src/engine/resultCard';
import type { BracketDoc } from '../src/types';

const base: BracketDoc = {
  version: 1,
  generatedAt: 0,
  format: 'knockout',
  playerIds: ['a', 'b', 'c', 'd', 'e'],
  groups: [],
  matches: [],
  currentMatchIds: [],
  awards: [
    { key: 'champion', label: '冠軍', entryIds: ['a'] },
    { key: 'runnerUp', label: '亞軍', entryIds: ['b'] },
    { key: 'third', label: '季軍', entryIds: ['c', 'd'] },
    { key: 'xtreme', label: 'Xtreme 王', entryIds: ['a', 'e'] },
    { key: 'bestName', label: '最佳陀螺命名', entryIds: [], manual: true },
  ],
  finalRanking: ['a', 'b', 'c', 'd'],
};

describe('成績圖卡資料', () => {
  it('並列季軍不會寫成第 4 名', () => {
    expect(playerHonors(base, 'd')).toMatchObject({ rank: undefined, awards: [{ key: 'third' }] });
  });

  it('沒有名次的選手只列稱號', () => {
    expect(playerHonors(base, 'e')).toMatchObject({ rank: undefined, awards: [{ key: 'xtreme' }] });
  });

  it('淘汰賽：沒進前幾名的列在全員參加獎，空的獎項不列', () => {
    const d = resultsCardData(base);
    expect(d.third).toEqual(['c', 'd']);
    expect(d.rest).toEqual([]);
    expect(d.participants).toEqual(['e']);
    expect(d.others.map((a) => a.key)).toEqual(['xtreme']);
  });

  it('單循環：第 4 名以後列完整名次', () => {
    const b: BracketDoc = {
      ...base,
      format: 'roundRobin',
      awards: base.awards!.map((a) => (a.key === 'third' ? { ...a, entryIds: ['c'] } : a)),
      finalRanking: ['a', 'b', 'c', 'e', 'd'],
    };
    expect(playerHonors(b, 'e').rank).toBe(4);
    const d = resultsCardData(b);
    expect(d.rest).toEqual([{ id: 'e', rank: 4 }, { id: 'd', rank: 5 }]);
    expect(d.participants).toEqual([]);
  });
});
