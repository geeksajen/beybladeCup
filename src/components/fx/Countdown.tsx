import { useEffect, useRef, useState } from 'react';
import { FitToScreen } from '../screen/FitToScreen';

const STEPS = ['3', '2', '1', 'Go Shoot!'];

/** 「3, 2, 1, Go Shoot!」全螢幕倒數。 */
export function Countdown({ onDone, title }: { onDone: () => void; title?: string }) {
  const [step, setStep] = useState(0);
  const done = useRef(onDone);
  done.current = onDone;
  useEffect(() => {
    if (step >= STEPS.length) {
      done.current();
      return;
    }
    const t = setTimeout(() => setStep((s) => s + 1), step === STEPS.length - 1 ? 1400 : 900);
    return () => clearTimeout(t);
  }, [step]);
  if (step >= STEPS.length) return null;
  const last = step === STEPS.length - 1;
  return (
    <div className="fixed inset-0 z-50 bg-canvas/90 p-3 backdrop-blur">
      <FitToScreen maxScale={1}>
        <div className="flex flex-col items-center">
          {title && <div className="mb-6 px-4 text-center text-2xl font-bold text-ink md:text-4xl">{title}</div>}
          <div
            key={step}
            className={`animate-pop font-display neon-text ${last ? 'text-6xl text-accent md:text-9xl' : 'text-[10rem] text-primary md:text-[16rem]'}`}
          >
            {STEPS[step]}
          </div>
        </div>
      </FitToScreen>
    </div>
  );
}
