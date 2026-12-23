import qrcode from 'qrcode-generator';
import { useMemo } from 'react';

/** 四周的留白（格數），太窄會掃不到。 */
const QUIET = 4;

/** QR code：一律白底黑格，深色主題下手機才掃得到。 */
export function QrCode({ url, className = '' }: { url: string; className?: string }) {
  const { size, path } = useMemo(() => {
    const qr = qrcode(0, 'M');
    qr.addData(url);
    qr.make();
    const n = qr.getModuleCount();
    let d = '';
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (qr.isDark(r, c)) d += `M${c + QUIET} ${r + QUIET}h1v1h-1z`;
    return { size: n + QUIET * 2, path: d };
  }, [url]);
  return (
    <svg viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`QR code：${url}`} shapeRendering="crispEdges" className={`rounded-2xl ${className}`}>
      <rect width={size} height={size} fill="#fff" />
      <path d={path} fill="#000" />
    </svg>
  );
}
