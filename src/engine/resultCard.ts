import type { Award, BracketDoc } from '../types';

const PODIUM_KEYS = ['champion', 'runnerUp', 'third'];

export interface PlayerHonors {
  /** 沒有冠亞季軍稱號時才有：第幾名（1 起算）。 */
  rank?: number;
  awards: Award[];
}

/**
 * 選手圖卡上的名次與稱號。沒有季軍戰時兩位並列季軍，但 finalRanking 會排成第 3、4 名，
 * 所以有冠亞季軍稱號的就不再寫「第 N 名」。
 */
export function playerHonors(b: BracketDoc, id: string): PlayerHonors {
  const awards = (b.awards ?? []).filter((a) => a.entryIds.includes(id));
  const idx = b.finalRanking?.indexOf(id) ?? -1;
  return { rank: idx >= 0 && !awards.some((a) => PODIUM_KEYS.includes(a.key)) ? idx + 1 : undefined, awards };
}

export interface ResultsCardData {
  champion: string[];
  runnerUp: string[];
  third: string[];
  /** 冠亞季軍以外的稱號。 */
  others: Award[];
  /** 第 4 名以後（單循環才有完整名次）。 */
  rest: { id: string; rank: number }[];
  /** 名次沒有列到的選手，放在「全員參加獎」。 */
  participants: string[];
}

export function resultsCardData(b: BracketDoc): ResultsCardData {
  const awards = b.awards ?? [];
  const ids = (key: string) => awards.find((a) => a.key === key)?.entryIds ?? [];
  const champion = ids('champion');
  const runnerUp = ids('runnerUp');
  const third = ids('third');
  const podium = new Set([...champion, ...runnerUp, ...third]);
  const rest = (b.finalRanking ?? []).map((id, i) => ({ id, rank: i + 1 })).filter((r) => !podium.has(r.id));
  const listed = new Set([...podium, ...rest.map((r) => r.id)]);
  return {
    champion,
    runnerUp,
    third,
    others: awards.filter((a) => !PODIUM_KEYS.includes(a.key) && a.entryIds.length > 0),
    rest,
    participants: b.playerIds.filter((id) => !listed.has(id)),
  };
}
