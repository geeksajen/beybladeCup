import { useEffect, useRef, useState } from 'react';
import { ArenaFxOverlay, useArenaEvents } from '../components/fx/ArenaFx';
import { Confetti } from '../components/fx/Confetti';
import { Countdown } from '../components/fx/Countdown';
import { DrawAnimation } from '../components/fx/DrawAnimation';
import { Icon } from '../components/icons';
import { QrCode } from '../components/QrCode';
import { FitToScreen } from '../components/screen/FitToScreen';
import { FocusView } from '../components/screen/FocusView';
import { classifyEntries } from '../engine/registration';
import { liveMatches } from '../engine/screen';
import { displayName, formatCountdown, formatDateTime, siteUrl } from '../lib/format';
import { useNow, usePersistentState, useWakeLock } from '../lib/hooks';
import { isAudioReady, unlockAudio } from '../lib/sound';
import { useReadyEvent } from '../providers/EventProvider';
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

/** 控制鈕在最後一次操作後多久隱藏。 */
const CONTROLS_MS = 6000;

/** 剛開啟頁面或剛操作過（點螢幕、動滑鼠）時為 true。 */
function useRecentActivity(ms: number): boolean {
  const [active, setActive] = useState(true);
  useEffect(() => {
    let t = setTimeout(() => setActive(false), ms);
    const wake = () => {
      setActive(true);
      clearTimeout(t);
      t = setTimeout(() => setActive(false), ms);
    };
    window.addEventListener('pointerdown', wake);
    window.addEventListener('pointermove', wake);
    return () => {
      clearTimeout(t);
      window.removeEventListener('pointerdown', wake);
      window.removeEventListener('pointermove', wake);
    };
  }, [ms]);
  return active;
}

/** 全螢幕；手機（Android）順便鎖定橫向，投影到電視才會滿版。不支援鎖定的裝置會略過。 */
async function enterFullscreen(): Promise<void> {
  try {
    await document.documentElement.requestFullscreen();
    await (screen.orientation as ScreenOrientation & { lock?: (o: string) => Promise<void> }).lock?.('landscape');
  } catch {
    /* 瀏覽器不支援或拒絕 */
  }
}

/**
 * 大螢幕只顯示目前對戰，不輪播；終結技、勝利等特效播完就回到對戰。
 * 賽前顯示活動資訊，公布結果後顯示頒獎。
 */
type Mode = 'pre' | 'results' | 'focus';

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

  const mode: Mode = ev.status === 'finished' && bracket?.awards ? 'results' : bracket ? 'focus' : 'pre';

  useEffect(() => {
    const onChange = () => setIsFull(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  const firstLive = bracket ? liveMatches(bracket)[0] : undefined;
  // 控制鈕平常隱藏，不佔畫面；點一下螢幕（或動滑鼠）會再出現
  const needsTap = (soundPref === 'on' && !audioReady) || wakeLock.state === 'blocked';
  const showControls = useRecentActivity(CONTROLS_MS) || needsTap;

  let content;
  if (mode === 'results' && bracket) {
    content = (
      <div className="w-[1200px]">
        <ResultsView bracket={bracket} entryById={entryById} title={ev.title} big />
      </div>
    );
  } else if (mode === 'pre' || !bracket) {
    const c = classifyEntries(entries, ev.capacity, ev.waitlistCapacity);
    content = (
      <div className="flex w-[1200px] flex-col items-center text-center portrait:w-[800px]">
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
  } else {
    content = <FocusView bracket={bracket} entryById={entryById} predictionsOpen={!!ev.predictionsOpen} />;
  }

  return (
    <div className="arena-bg fixed inset-0 flex cursor-default flex-col gap-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pl-[max(0.75rem,env(safe-area-inset-left))] pr-[max(0.75rem,env(safe-area-inset-right))] pt-[max(0.5rem,env(safe-area-inset-top))]">
      {mode === 'results' && <Confetti count={140} />}

      {/* 控制鈕自己佔一列，不會蓋到比賽內容 */}
      <div className={`z-40 shrink-0 justify-end gap-2 whitespace-nowrap ${showControls ? 'flex' : 'hidden'}`}>
        {wakeLock.state === 'unsupported' && (
          <span className="rounded-full bg-raised/80 px-3 py-1.5 text-xs text-ink">請到裝置設定關閉自動鎖定</span>
        )}
        {wakeLock.state === 'blocked' && (
          <button type="button" onClick={wakeLock.request} className="rounded-full bg-gold px-3 py-1.5 text-xs font-bold text-on">
            保持螢幕不關
          </button>
        )}
        {soundPref === 'on' && !audioReady ? (
          <button type="button" onClick={enableAudio} className="animate-pulse rounded-full bg-gold px-3 py-1.5 text-xs font-bold text-on">
            <Icon name="soundOff" className="mr-1" />
            開啟音效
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
        {!isFull && document.fullscreenEnabled && (
          <button
            type="button"
            onClick={() => {
              if (soundPref === 'on') enableAudio();
              void enterFullscreen();
            }}
            className="rounded-full bg-raised/80 px-3 py-1.5 text-xs text-ink"
          >
            <Icon name="fullscreen" className="mr-1" />
            全螢幕
          </button>
        )}
      </div>

      <div className="min-h-0 flex-1">
        <FitToScreen key={mode}>{content}</FitToScreen>
      </div>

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
