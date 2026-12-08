'use client';

import { STANDARD_SHUTTERS_S } from './types';
import { formatShutterSeconds } from './calculation';

interface Props {
  shutterSeconds: number | null;
}

/** Compact log-scale of standard shutters with marker for exact result. */
export function ShutterSpeedScale({ shutterSeconds }: Props) {
  const min = Math.log2(STANDARD_SHUTTERS_S[0]!);
  const max = Math.log2(STANDARD_SHUTTERS_S[STANDARD_SHUTTERS_S.length - 1]!);
  const span = max - min;
  const pos =
    shutterSeconds != null && shutterSeconds > 0
      ? ((Math.log2(shutterSeconds) - min) / span) * 100
      : null;
  const clamped = pos == null ? null : Math.min(100, Math.max(0, pos));

  return (
    <figure className="rounded-xl border border-border bg-muted/20 px-3 py-3">
      <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
        Shutter-speed scale
      </p>
      <div className="relative mt-3 h-3 rounded-full bg-gradient-to-r from-sky-200 via-primary/40 to-amber-200">
        {clamped != null ? (
          <span
            className="absolute top-1/2 h-4 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent"
            style={{ left: `${clamped}%` }}
            title={formatShutterSeconds(shutterSeconds!)}
          />
        ) : null}
      </div>
      <div className="mt-2 flex justify-between text-[10px] text-muted-foreground">
        <span>1/8000</span>
        <span>1/125</span>
        <span>1 s</span>
        <span>30 s</span>
      </div>
      <figcaption className="mt-2 text-xs text-muted-foreground">
        Marker shows the exact calculated duration on a log scale of common
        camera settings.
      </figcaption>
    </figure>
  );
}
