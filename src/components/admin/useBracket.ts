import { refreshBracket } from '../../engine/advance';
import { useReadyEvent } from '../../providers/EventProvider';
import type { BracketDoc } from '../../types';
import { useAction } from '../ui';

const TAP_GUARD_MS = 300;

/**
 * 計分的共用流程：套用純函式 → 重新計算晉級與目前場次 → 先存手機、背景送出（store/offlineStore.ts）。
 * 斷線時照常計分，連線後自動補送。
 */
export function useBracketMutation() {
  const { store, event } = useReadyEvent();
  const action = useAction();
  const mutate = (fn: (b: BracketDoc) => BracketDoc) =>
    action.run(async () => {
      store.scoreBracket((cur) => refreshBracket(fn(cur), event.rules.arenaCount), event.rules.arenaCount);
      // 存在本機是瞬間完成的，短暫鎖住按鈕避免連點兩下記成兩局
      await new Promise((r) => setTimeout(r, TAP_GUARD_MS));
    });
  return { ...action, mutate };
}
