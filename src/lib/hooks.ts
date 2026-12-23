import { useCallback, useEffect, useRef, useState } from 'react';

export function useNow(intervalMs = 1000): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), intervalMs);
    return () => clearInterval(t);
  }, [intervalMs]);
  return now;
}

/** 記住使用者偏好（例如後台目前分頁）；storage 不可用時退回預設值。 */
export function usePersistentState<T extends string>(key: string, initial: T): [T, (v: T) => void] {
  const fullKey = `beybladeCup:pref:${key}`;
  const [value, setValue] = useState<T>(() => {
    try {
      return (localStorage.getItem(fullKey) as T | null) ?? initial;
    } catch {
      return initial;
    }
  });
  const set = (v: T) => {
    setValue(v);
    try {
      localStorage.setItem(fullKey, v);
    } catch {
      /* ignore */
    }
  };
  return [value, set];
}

export type WakeLockState = 'off' | 'on' | 'blocked' | 'unsupported';

/** 讓螢幕不會自動關閉。切到別的分頁時瀏覽器會自動解除，回來後重新取得。 */
export function useWakeLock(enabled: boolean): { state: WakeLockState; request: () => void } {
  const [state, setState] = useState<WakeLockState>('off');
  const lock = useRef<WakeLockSentinel | null>(null);
  const wanted = useRef(false);

  const request = useCallback(() => {
    if (!wanted.current || document.visibilityState !== 'visible' || (lock.current && !lock.current.released)) return;
    if (!('wakeLock' in navigator)) return setState('unsupported');
    navigator.wakeLock.request('screen').then(
      (l) => {
        // 等待期間已經不需要、或另一次請求先成功
        if (!wanted.current || (lock.current && !lock.current.released)) return void l.release();
        lock.current = l;
        setState('on');
        // 省電模式等原因被系統解除（切換分頁的情況由 visibilitychange 重新取得）
        l.addEventListener('release', () => {
          if (wanted.current && document.visibilityState === 'visible') setState('blocked');
        });
      },
      () => {
        if (wanted.current && document.visibilityState === 'visible') setState('blocked');
      },
    );
  }, []);

  useEffect(() => {
    if (!enabled) return;
    wanted.current = true;
    request();
    document.addEventListener('visibilitychange', request);
    return () => {
      wanted.current = false;
      document.removeEventListener('visibilitychange', request);
      void lock.current?.release();
      lock.current = null;
      setState('off');
    };
  }, [enabled, request]);

  return { state, request };
}
