import { useEffect, useState } from 'react';
import { matchLabel } from '../../lib/format';
import { useNow } from '../../lib/hooks';
import { useReadyEvent } from '../../providers/EventProvider';
import type { SyncState } from '../../store/types';
import { Icon } from '../icons';
import { Button } from '../ui';

/** 正常連線時送出只要一瞬間，超過這段時間才顯示提示，避免每記一局就閃一下。 */
const QUIET_MS = 2000;

/** 計分還沒送到雲端時的提示：斷線、錯誤、或兩支手機改到同一場。 */
export function SyncBanner() {
  const { store } = useReadyEvent();
  const [sync, setSync] = useState<SyncState>();
  const now = useNow();
  useEffect(() => store.subscribeSync(setSync), [store]);

  if (!sync?.pending) return null;

  if (sync.conflict) {
    const regenerated = sync.conflict.kind === 'regenerated';
    const names = sync.conflict.kind === 'matches' ? sync.conflict.matchIds.map(matchLabel).join('、') : '';
    return (
      <div role="alert" className="mb-4 space-y-2 rounded-xl border border-danger bg-danger/10 p-3 text-sm text-danger">
        <div className="font-bold">
          <Icon name="alert" className="mr-1" />
          {regenerated ? '賽程已經被重新抽籤或刪除' : `另一支手機也改了比分：${names}`}
        </div>
        <p className="text-ink">
          {regenerated ? '這支手機上還沒送出的比分對不上新的賽程，只能改用雲端的版本。' : '兩邊的比分不同，請選一個。其他場次不受影響；如果晉級的人改變，後面場次的比分會清空。'}
        </p>
        {sync.offline && <p className="text-xs text-gold">目前斷線，請等網路恢復後再選。</p>}
        <div className="flex gap-2">
          {!regenerated && (
            <Button className="flex-1 text-sm" onClick={() => void store.resolveConflict('local')}>
              用這支手機的
            </Button>
          )}
          <Button
            variant="secondary"
            className="flex-1 text-sm"
            onClick={() => {
              if (confirm('改用雲端的版本？這支手機上還沒送出的比分（包含其他場次）會全部刪除，無法復原。')) void store.resolveConflict('server');
            }}
          >
            用雲端的
          </Button>
        </div>
      </div>
    );
  }

  if (!sync.offline && !sync.error && now - (sync.since ?? now) < QUIET_MS) return null;
  return (
    <div role="status" className="mb-4 rounded-xl border border-gold/50 bg-gold/10 p-3 text-sm text-gold">
      <div className="font-bold">
        <Icon name="hourglass" className="mr-1" />
        {sync.error ? '比分還沒送出' : sync.offline ? '網路斷線，可以繼續計分' : '比分送出中…'}
      </div>
      <p className="mt-1 text-xs text-ink">
        {sync.matchCount > 0 ? `${sync.matchCount} 場的比分` : '修改'}已存在這支手機，連線後會自動送出。送出前請不要清除瀏覽資料，大螢幕也還不會更新。
      </p>
      {sync.error && <p className="mt-1 text-xs text-danger">{sync.error}</p>}
    </div>
  );
}
