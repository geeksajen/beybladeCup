import { useCallback, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { externalBrowserUrl, isInAppBrowser, isLineBrowser } from '../../lib/format';
import { Icon } from '../icons';
import { Button, ErrorText, useAction } from '../ui';

interface Ready {
  file: File;
  /** 預覽用 data URL：內建瀏覽器長按 blob: 圖片常常存不下來。 */
  src: string;
  /** 下載用 blob URL。 */
  url: string;
}

async function toReady(canvas: HTMLCanvasElement, name: string): Promise<Ready> {
  const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, 'image/png'));
  if (!blob) throw new Error('圖片產生失敗，請再試一次');
  return { file: new File([blob], name, { type: 'image/png' }), src: canvas.toDataURL('image/png'), url: URL.createObjectURL(blob) };
}

const canShareFile = (file: File) => typeof navigator.share === 'function' && !!navigator.canShare?.({ files: [file] });

/**
 * 「存成圖片」：先產生並預覽，再按分享或下載。
 * 分成兩步是因為 iOS 只允許在點擊當下開啟分享選單，不能等圖片產生完才開。
 */
export function ShareImageButton({ label, fileName, make, className = '' }: { label: string; fileName: string; make: () => Promise<HTMLCanvasElement>; className?: string }) {
  const { busy, error, run } = useAction();
  const [ready, setReady] = useState<Ready>();
  const close = useCallback(() => setReady(undefined), []);
  useEffect(() => {
    if (ready) return () => URL.revokeObjectURL(ready.url);
  }, [ready]);
  return (
    <div className={className}>
      <Button variant="neon" className="w-full" disabled={busy} onClick={() => void run(async () => setReady(await toReady(await make(), fileName)))}>
        {busy ? '產生圖片中…' : label}
      </Button>
      <ErrorText>{error}</ErrorText>
      {ready && <ShareDialog ready={ready} onClose={close} />}
    </div>
  );
}

function ShareDialog({ ready, onClose }: { ready: Ready; onClose: () => void }) {
  const { pathname } = useLocation();
  const [failed, setFailed] = useState(false);
  const inApp = isInAppBrowser();
  const shareable = canShareFile(ready.file) && !failed;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  const share = () => {
    navigator.share({ files: [ready.file] }).catch((err: unknown) => {
      // 使用者自己關掉分享選單不算失敗
      if (!(err instanceof DOMException && err.name === 'AbortError')) setFailed(true);
    });
  };

  return (
    <div role="dialog" aria-modal="true" aria-label="成績圖卡" className="fixed inset-0 z-50 flex flex-col bg-canvas/95 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-[max(0.75rem,env(safe-area-inset-top))]">
      <div className="mx-auto flex w-full max-w-md items-center justify-between pb-2">
        <span className="font-bold">成績圖卡</span>
        <button type="button" autoFocus aria-label="關閉" className="p-2 text-2xl leading-none" onClick={onClose}>
          <Icon name="close" />
        </button>
      </div>
      <div className="flex min-h-0 flex-1 items-center justify-center">
        <img src={ready.src} alt="成績圖卡預覽" className="max-h-full max-w-full rounded-xl" />
      </div>
      <div className="mx-auto w-full max-w-md space-y-2 pt-3">
        {shareable && (
          <Button variant="neon" className="w-full" onClick={share}>
            分享圖片（可選 LINE）
          </Button>
        )}
        {!inApp && (
          <a
            href={ready.url}
            download={ready.file.name}
            className={`block rounded-xl px-4 py-2.5 text-center font-bold ${shareable ? 'bg-line text-ink' : 'bg-primary text-on'}`}
          >
            下載圖片
          </a>
        )}
        {inApp && isLineBrowser() && (
          <a
            href={externalBrowserUrl(pathname)}
            className={`block rounded-xl px-4 py-2.5 text-center font-bold ${shareable ? 'bg-line text-ink' : 'bg-primary text-on'}`}
          >
            改用手機瀏覽器開啟
          </a>
        )}
        <p className="text-center text-xs text-ink-muted">
          {!inApp
            ? '手機也可以長按圖片儲存。'
            : shareable
              ? '也可以長按圖片儲存。'
              : `可以試著長按圖片儲存；存不了的話，${isLineBrowser() ? '按上面的按鈕' : '點右上角「⋯」用手機瀏覽器開啟'}，再按一次「存成圖片」。`}
        </p>
      </div>
    </div>
  );
}
