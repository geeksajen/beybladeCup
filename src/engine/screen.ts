import type { BracketDoc, Match } from '../types';

/** 目前進行中的場次（每個戰鬥盤一場）。 */
export function liveMatches(b: BracketDoc): Match[] {
  return b.currentMatchIds.map((id) => b.matches.find((m) => m.id === id)).filter((m): m is Match => !!m);
}
