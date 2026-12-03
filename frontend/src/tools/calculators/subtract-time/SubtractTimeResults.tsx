'use client';

import type { TimeDifferenceResult } from './types';

interface Props {
  result: TimeDifferenceResult | null;
  hasPartialInput: boolean;
}

export function SubtractTimeResults({ result, hasPartialInput }: Props) {
  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/20 px-4 py-6 text-sm text-muted-foreground"
        role="status"
      >
        {hasPartialInput
          ? 'Enter valid hours (≥0) and minutes/seconds (0–59) for both times.'
          : 'Enter Time 1 and Time 2 durations to calculate the difference.'}
      </div>
    );
  }

  const sign = result.isNegative ? '−' : '';

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-2xl border border-border bg-muted/20 p-4">
        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          Time difference
        </p>
        <p className="mt-1 text-2xl font-semibold text-accent">
          {result.primaryLabel}
        </p>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-border bg-white px-3 py-3 text-center">
            <p className="text-[11px] uppercase tracking-wide text-muted-foreground">
              Hours
            </p>
            <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-accent">
              {sign}
              {result.hours}
            </p>
            <p className="text-xs text-muted-foreground">hrs</p>
          </div>
          <div className="rounded-xl border border-border bg-white px-3 py-3 text-center">
            <p className="text-[11px] uppercase tracking-wide text-muted-foreground">
              Minutes
            </p>
            <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-accent">
              {result.minutes}
            </p>
            <p className="text-xs text-muted-foreground">min</p>
          </div>
          <div className="rounded-xl border border-border bg-white px-3 py-3 text-center">
            <p className="text-[11px] uppercase tracking-wide text-muted-foreground">
              Seconds
            </p>
            <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-accent">
              {result.seconds}
            </p>
            <p className="text-xs text-muted-foreground">sec</p>
          </div>
        </div>
        <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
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
