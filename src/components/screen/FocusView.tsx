import { liveMatches } from '../../engine/screen';
import { describeSource, siteUrl } from '../../lib/format';
import type { BracketDoc, EntryDoc } from '../../types';
import { PlayerName } from '../avatars';
import { LiveMatchCard, upcomingMatches } from '../bracket/LiveMatch';
import { Icon } from '../icons';
import { QrCode } from '../QrCode';

/**
 * 大螢幕主版面：只放目前對戰（大字比分），下面一行小字是下一場。
 * 電視／iPad 直接開網頁時另外放 QR code；手機投影時空間小，不放。
 */
export function FocusView({ bracket, entryById, predictionsOpen }: { bracket: BracketDoc; entryById: Map<string, EntryDoc>; predictionsOpen: boolean }) {
  const live = liveMatches(bracket);
  const notStarted = live.length > 0 && live.every((m) => m.battles.length === 0 && !m.manualScore);
  const allDone = bracket.matches.every((m) => m.isBye || m.status === 'done');
  const next = upcomingMatches(bracket, 1)[0];
  const name = (id: string | undefined, src: string | undefined) => (id ? <PlayerName entry={entryById.get(id)} /> : describeSource(src));
  return (
    <div className="flex w-[1600px] flex-col gap-6 portrait:w-[960px]">
      {live.length === 0 ? (
        <div className="py-10 text-center">
          <Icon name="bey" className="animate-spin-slow text-9xl text-primary" />
          <p className="mt-6 text-6xl font-black text-ink-muted">{allDone ? '所有比賽打完了，等待頒獎！' : '等待下一場…'}</p>
        </div>
      ) : (
        <>
          {notStarted && (
            <div className="animate-pulse text-center text-5xl font-black text-gold">
              <Icon name="megaphone" className="mr-3" />
              請選手上場準備！
            </div>
          )}
          <div className={`grid gap-6 ${live.length > 1 ? 'grid-cols-2 portrait:grid-cols-1' : 'grid-cols-1'}`}>
            {live.map((m) => (
              <LiveMatchCard key={m.id} match={m} entryById={entryById} size={live.length > 1 ? 'lg' : 'xl'} />
            ))}
          </div>
        </>
      )}
      {next && (
        <div className="truncate text-center text-4xl font-bold leading-normal text-ink-muted">
          下一場：{name(next.p1, next.p1Source)} vs {name(next.p2, next.p2Source)}
        </div>
      )}
      <div className="hidden justify-center gap-16 [@media(min-width:900px)_and_(min-height:600px)]:flex">
        <ScanHint path="/bracket" text="手機看對戰表" />
        {predictionsOpen && <ScanHint path="/predict" text="手機猜冠軍" />}
      </div>
    </div>
  );
}

function ScanHint({ path, text }: { path: string; text: string }) {
  return (
    <div className="flex items-center gap-4">
      <QrCode url={siteUrl(path)} className="h-32 w-32 shrink-0" />
      <p className="text-3xl font-bold text-ink-muted">{text}</p>
    </div>
  );
}
