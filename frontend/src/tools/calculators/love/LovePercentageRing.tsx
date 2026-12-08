'use client';

import * as React from 'react';

const R = 54;
const C = 2 * Math.PI * R;

export function LovePercentageRing({ score }: { score: number }) {
  const clamped = Math.min(100, Math.max(0, score));
  const [display, setDisplay] = React.useState(0);
  const reduceMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  React.useEffect(() => {
    if (reduceMotion) {
      setDisplay(clamped);
      return;
    }
    setDisplay(0);
    let frame = 0;
    const start = performance.now();
    const duration = 700;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - t) ** 3;
      setDisplay(Math.round(clamped * eased));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [clamped, reduceMotion]);

  const offset = C * (1 - display / 100);

  return (
    <div
      className="relative mx-auto h-40 w-40"
      role="img"
      aria-label={`${display} percent compatibility`}
    >
      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
        <circle
          cx="60"
          cy="60"
          r={R}
          fill="none"
          stroke="currentColor"
          strokeWidth="10"
          className="text-muted/40"
        />
        <circle
          cx="60"
          cy="60"
          r={R}
          fill="none"
          stroke="currentColor"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset={offset}
          className="text-primary transition-[stroke-dashoffset] duration-75"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-semibold tabular-nums text-accent">
          {display}%
        </span>
        <span className="text-lg text-rose-500" aria-hidden>
          ♥
        </span>
      </div>
    </div>
  );
}
