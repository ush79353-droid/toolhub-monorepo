'use client';

import type { SiderealTimeResult } from './types';

interface Props {
  result: SiderealTimeResult | null;
  hasPartialInput: boolean;
}

export function SiderealTimeResults({ result, hasPartialInput }: Props) {
  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/20 px-4 py-6 text-sm text-muted-foreground"
        role="status"
      >
        {hasPartialInput
          ? 'Enter a valid date, time, UTC offset, and longitude to calculate sidereal time.'
          : 'Select a mode and enter date, time, offset, and longitude to calculate sidereal time.'}
      </div>
    );
  }

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-2xl border border-border bg-muted/20 p-4">
        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          Sidereal time
        </p>
        <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-accent">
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
