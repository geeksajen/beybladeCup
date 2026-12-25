import { useEffect, useMemo, useRef, useState } from 'react';
import { ArenaFxOverlay, useArenaEvents } from '../components/fx/ArenaFx';
import { Confetti } from '../components/fx/Confetti';
import { Countdown } from '../components/fx/Countdown';
import { DrawAnimation } from '../components/fx/DrawAnimation';
import { Icon } from '../components/icons';
import { QrCode } from '../components/QrCode';
import { FocusView } from '../components/screen/FocusView';
import { PostMatchView } from '../components/screen/PostMatchView';
import { Ticker, tickerItems } from '../components/screen/Ticker';
import { computeMeta } from '../engine/meta';
import { classifyEntries } from '../engine/registration';
import { isBattling, liveMatches, POST_MATCH_MS } from '../engine/screen';
import { displayName, formatCountdown, formatDateTime, siteUrl } from '../lib/format';
import { useNow, usePersistentState, useWakeLock } from '../lib/hooks';
import { isAudioReady, unlockAudio } from '../lib/sound';
import { usePredictions, useReadyEvent } from '../providers/EventProvider';
import { ResultsView } from './Results';
import { PlayerName } from '../components/avatars';

/** 同步動畫只在觸發後這段時間內打開大螢幕才會播放（避免重新整理時重播舊動畫）。 */
const FRESH_MS = 15000;

/** 偵測某個時間戳記欄位被更新（例如 drawAt、countdownAt），回傳是否該播放。 */
function useTrigger(value: number | undefined): [boolean, () => void] {
  const seen = useRef<number | undefined>(undefined);
  const [active, setActive] = useState(false);
  useEffect(() => {
    if (value && value !== seen.current) {
      seen.current = value;
      if (Math.abs(Date.now() - value) < FRESH_MS) setActive(true);
    }
  }, [value]);
  return [active, () => setActive(false)];
}

/**
 * 大螢幕固定顯示目前比賽狀態（主版面），不輪播。
 * 只有一場剛結束時短暫顯示積分更新／晉級畫面，下一場開打就立刻切回來。
 */
type Mode = 'pre' | 'results' | 'focus' | 'post';

export default function Screen() {
  const { event: ev, bracket, entries, entryById } = useReadyEvent();
  const now = useNow();
  const [isFull, setIsFull] = useState(false);
  const [drawing, stopDrawing] = useTrigger(bracket?.drawAt);
  const [countingDown, stopCountdown] = useTrigger(bracket?.countdownAt);
  const wakeLock = useWakeLock(true);
  const arena = useArenaEvents(bracket, ev.rules);
  const [soundPref, setSoundPref] = usePersistentState<'on' | 'off'>('screenSound', 'on');
  const [audioReady, setAudioReady] = useState(isAudioReady);
  const enableAudio = () => void unlockAudio().then(setAudioReady);
  const preds = usePredictions(!!ev.predictionsOpen);
  const meta = useMemo(() => (bracket ? computeMeta(bracket) : undefined), [bracket]);

  const lastWin = arena.lastWin;
  const postMatch = bracket && lastWin && now - lastWin.at < POST_MATCH_MS && bracket.matches.some((m) => m.id === lastWin.matchId && m.status === 'done');
  const mode: Mode =
    ev.status === 'finished' && bracket?.awards ? 'results' : !bracket ? 'pre' : postMatch && !isBattling(bracket, now) ? 'post' : 'focus';

  useEffect(() => {
    const onChange = () => setIsFull(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  const firstLive = bracket ? liveMatches(bracket)[0] : undefined;
  const showTicker = !!bracket && mode === 'focus';

  let content;
  if (mode === 'results' && bracket) {
    content = (
      <>
        <Confetti count={140} />
        <ResultsView bracket={bracket} entryById={entryById} title={ev.title} big />
      </>
    );
  } else if (mode === 'pre' || !bracket) {
    const c = classifyEntries(entries, ev.capacity, ev.waitlistCapacity);
    content = (
      <div className="flex min-h-[80vh] flex-col items-center justify-center text-center">
        <Icon name="bey" className="animate-spin-slow text-9xl text-primary" />
        <h1 className="neon-text mt-6 text-7xl font-black">{ev.title}</h1>
        <p className="mt-4 text-3xl text-ink">{formatDateTime(ev.startAt)}</p>
        {ev.startAt > now && <p className="font-display mt-6 text-5xl text-primary">{formatCountdown(ev.startAt - now)}</p>}
        <div className="mt-10 flex max-w-6xl flex-wrap justify-center gap-3">
          {c.confirmed.map((e) => (
            <span key={e.id} className={`rounded-full px-4 py-2 text-2xl font-bold ${e.checkedIn ? 'bg-primary/30 text-primary' : 'bg-raised text-ink-muted'}`}>
              <PlayerName entry={e} />
            </span>
          ))}
        </div>
        <div className="mt-10 flex items-center gap-6 text-left">
          <QrCode url={siteUrl('/')} className="h-48 w-48" />
          <p className="text-3xl font-bold leading-snug">
            手機掃一下
            <br />
            <span className="text-primary">看比賽資訊和名單</span>
          </p>
        </div>
      </div>
    );
  } else if (mode === 'post' && lastWin) {
    content = <PostMatchView bracket={bracket} matchId={lastWin.matchId} entryById={entryById} />;
  } else {
    content = (
      <div className="h-[calc(100dvh-9rem)]">
        <FocusView bracket={bracket} entryById={entryById} arenaCount={ev.rules.arenaCount} predictionsOpen={!!ev.predictionsOpen} />
      </div>
    );
  }

  return (
    <div className={`arena-bg min-h-dvh cursor-default p-6 md:p-10 ${showTicker ? 'pb-24' : ''}`}>
      {content}

      {/* 控制鈕放右上角，不擋跑馬燈 */}
      <div className="fixed right-3 top-3 z-40 flex gap-2 opacity-60 hover:opacity-100">
        {wakeLock.state === 'unsupported' && (
          <span className="rounded-full bg-raised/80 px-3 py-1.5 text-xs text-ink">請到裝置設定關閉自動鎖定</span>
        )}
        {wakeLock.state === 'blocked' && (
          <button type="button" onClick={wakeLock.request} className="rounded-full bg-gold px-4 py-2 text-sm font-bold text-on">
            點一下保持螢幕不關
          </button>
        )}
        {soundPref === 'on' && !audioReady ? (
          <button type="button" onClick={enableAudio} className="animate-pulse rounded-full bg-gold px-4 py-2 text-sm font-bold text-on">
            <Icon name="soundOff" className="mr-1" />
            點一下開啟音效
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              if (soundPref === 'on') return setSoundPref('off');
              setSoundPref('on');
              enableAudio();
            }}
            className="rounded-full bg-raised/80 px-3 py-1.5 text-xs text-ink"
          >
            {soundPref === 'on' ? (
              <Icon name="soundOn" className="text-base" title="音效開" />
            ) : (
              <>
                <Icon name="soundOff" className="mr-1" />
                音效關
              </>
            )}
          </button>
        )}
        {!isFull && (
          <button
            type="button"
            onClick={() => {
              if (soundPref === 'on') enableAudio();
              void document.documentElement.requestFullscreen?.().catch(() => undefined);
            }}
            className="rounded-full bg-raised/80 px-3 py-1.5 text-xs text-ink"
          >
            <Icon name="fullscreen" className="mr-1" />
            全螢幕
          </button>
        )}
      </div>

      {showTicker && bracket && (
        <Ticker items={tickerItems({ bracket, ev, entryById, preds, meta, recentAchievements: arena.recentAchievements, now })} />
      )}

      {drawing && bracket && (
        <DrawAnimation
          groups={bracket.groups.length ? bracket.groups : [{ id: 'all', name: '參賽選手', playerIds: bracket.playerIds }]}
          entryById={entryById}
          onDone={stopDrawing}
          big
        />
      )}
      {countingDown && !drawing && (
        <Countdown
          onDone={stopCountdown}
          title={firstLive ? `${displayName(entryById.get(firstLive.p1 ?? ''))}  vs  ${displayName(entryById.get(firstLive.p2 ?? ''))}` : undefined}
        />
      )}
      {arena.current && !drawing && !countingDown && (
        <ArenaFxOverlay key={arena.current.id} event={arena.current} entryById={entryById} sound={soundPref === 'on' && audioReady} onDone={arena.next} />
      )}
    </div>
  );
}
