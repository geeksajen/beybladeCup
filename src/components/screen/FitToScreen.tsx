import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';

/**
 * 把內容等比例縮放到剛好放進外框並置中。大螢幕可能是電視、iPad，也可能是手機投影，
 * 用縮放代替各種斷點，任何尺寸都不會超出畫面或互相蓋住。
 * 內容要有自己的寬度（例如 w-[1600px]）；maxScale 是最多放大幾倍。
 */
export function FitToScreen({ children, maxScale = 3 }: { children: ReactNode; maxScale?: number }) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useLayoutEffect(() => {
    const o = outer.current!;
    const i = inner.current!;
    const measure = () => {
      if (i.offsetWidth && i.offsetHeight) setScale(Math.min(maxScale, o.clientWidth / i.offsetWidth, o.clientHeight / i.offsetHeight));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(o);
    ro.observe(i);
    return () => ro.disconnect();
  }, [maxScale]);

  return (
    <div ref={outer} className="relative h-full w-full">
      <div ref={inner} className="absolute left-1/2 top-1/2 w-max" style={{ transform: `translate(-50%, -50%) scale(${scale})` }}>
        {children}
      </div>
    </div>
  );
}
