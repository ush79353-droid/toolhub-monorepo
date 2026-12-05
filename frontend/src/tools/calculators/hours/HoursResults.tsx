'use client';

import type { HoursResult } from './types';

interface Props {
  result: HoursResult | null;
  modeIsTimer: boolean;
  timerLabel: string;
}

export function HoursResults({ result, modeIsTimer, timerLabel }: Props) {
  if (modeIsTimer) {
    return (
      <div className="rounded-2xl border border-border bg-muted/20 p-4" aria-live="polite">
        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          Timer elapsed
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
          {timerLabel}
        </p>
      </div>
    );
  }

  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/20 px-4 py-6 text-sm text-muted-foreground"
        role="status"
      >
        Enter valid times or amounts to see the calculated result.
      </div>
    );
  }

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-2xl border border-border bg-muted/20 p-4">
        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          Result
        </p>
        <p className="mt-1 text-2xl font-semibold text-accent">
          {result.primaryLabel}
        </p>
        <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
          {result.secondaryLines.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </div>
      <p className="text-xs text-muted-foreground">{result.modelNote}</p>
      <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
    </div>
  );
}
