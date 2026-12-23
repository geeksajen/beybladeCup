import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { turnAlert, type TurnAlert } from '../engine/player';
import { displayName, matchLabel } from '../lib/format';
import { useWakeLock } from '../lib/hooks';
import { playSound, unlockAudio } from '../lib/sound';
import { useReadyEvent } from '../providers/EventProvider';
import { Icon } from './icons';
import { Button } from './ui';

const KEY = 'beybladeCup:turnAlerts';

function loadIds(): string[] {
  try {
    const v: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

interface TurnAlertsValue {
  ids: string[];
  toggle: (entryId: string) => void;
}
const TurnAlertsContext = createContext<TurnAlertsValue | null>(null);

function ring() {
  playSound('turn');
  // iPhone 不支援震動，只有聲音
  navigator.vibrate?.([300, 150, 300]);
}

/**
 * 「輪到你」提醒：在公開頁面的任何一頁都有效，但網頁必須開著
 * （沒有伺服器，無法推播），所以開啟提醒時讓螢幕保持亮著。
 */
export function TurnAlertsProvider({ children }: { children: ReactNode }) {
  const { event: ev, bracket, entryById } = useReadyEvent();
  const [ids, setIds] = useState(loadIds);
  const [popups, setPopups] = useState<(TurnAlert & { entryId: string })[]>([]);
  const seen = useRef(new Set<string>());

  const watching = ev.status === 'running' && bracket ? ids.filter((id) => bracket.playerIds.includes(id)) : [];
  useWakeLock(watching.length > 0);

  // 重新整理後瀏覽器會再次禁止發聲，使用者點任何地方就恢復
  const active = watching.length > 0;
  useEffect(() => {
    if (!active) return;
    const unlock = () => void unlockAudio();
    document.addEventListener('click', unlock);
    return () => document.removeEventListener('click', unlock);
  }, [active]);

  const current = bracket
    ? watching.flatMap((entryId) => {
        const a = turnAlert(bracket, entryId, ev.rules);
        return a ? [{ ...a, entryId }] : [];
      })
    : [];
  const currentKey = current.map((a) => `${a.entryId}:${a.key}`).join('|');
  useEffect(() => {
    const fresh = current.filter((a) => !seen.current.has(`${a.entryId}:${a.key}`));
    fresh.forEach((a) => seen.current.add(`${a.entryId}:${a.key}`));
    // 已經開打或換人的提醒自動收起來
    setPopups((list) => [...list.filter((p) => current.some((a) => a.entryId === p.entryId && a.key === p.key)), ...fresh]);
    if (fresh.length) ring();
  }, [currentKey]);

  const value = useMemo<TurnAlertsValue>(
    () => ({
      ids,
      toggle: (entryId) => {
        const on = !ids.includes(entryId);
        const next = on ? [...ids, entryId] : ids.filter((x) => x !== entryId);
        setIds(next);
        try {
          localStorage.setItem(KEY, JSON.stringify(next));
        } catch {
          /* ignore */
        }
        // 點擊當下解鎖音效並試響一次，讓家長確認音量
        if (on) void unlockAudio().then((ok) => ok && ring());
      },
    }),
    [ids],
  );

  return (
    <TurnAlertsContext.Provider value={value}>
      {children}
      {popups.length > 0 && (
        <div role="alert" className="fixed inset-x-0 top-0 z-50 space-y-2 p-3">
          {popups.map((p) => {
            const opp = p.match.p1 === p.entryId ? p.match.p2 : p.match.p1;
            return (
              <div key={`${p.entryId}:${p.key}`} className={`mx-auto max-w-2xl rounded-2xl p-4 text-center text-on shadow-lg ${p.kind === 'live' ? 'bg-accent' : 'bg-gold'}`}>
                <div className="text-xl font-black">
                  <Icon name="megaphone" className="mr-1" />
                  {displayName(entryById.get(p.entryId))}，{p.kind === 'live' ? '輪到你上場了！' : '下一場就是你！'}
                </div>
                <div className="mt-1 text-sm font-bold">
                  {p.kind === 'live' && p.match.arena ? `${p.match.arena} 號戰鬥盤・` : ''}
                  {matchLabel(p.match.id)}・對手：{opp ? displayName(entryById.get(opp)) : '待定'}
                </div>
                <Button variant="secondary" className="mt-3 w-full" onClick={() => setPopups((list) => list.filter((x) => x !== p))}>
                  知道了
                </Button>
              </div>
            );
          })}
        </div>
      )}
    </TurnAlertsContext.Provider>
  );
}

/** 某位選手的提醒開關（只在比賽中、還有場次時由 NextUpBanner 顯示）。 */
export function TurnAlertToggle({ entryId }: { entryId: string }) {
  const ctx = useContext(TurnAlertsContext);
  if (!ctx) return null;
  const on = ctx.ids.includes(entryId);
  return (
    <div>
      <button
        type="button"
        aria-pressed={on}
        onClick={() => ctx.toggle(entryId)}
        className={`w-full rounded-xl px-3 py-2 text-sm font-bold ${on ? 'bg-success/15 text-success' : 'bg-raised text-ink'}`}
      >
        <Icon name={on ? 'soundOn' : 'soundOff'} className="mr-1" />
        {on ? '輪到時會響鈴提醒（點一下關閉）' : '開啟「輪到你」響鈴提醒'}
      </button>
      {on && <p className="mt-1 text-center text-[11px] text-ink-muted">請讓這個網頁開著、關掉靜音。螢幕會保持亮著，鎖定手機或切到別的 App 就不會響。</p>}
    </div>
  );
}
