'use client';

import type { WeekCalculatorResult } from './types';

interface Props {
  result: WeekCalculatorResult | null;
  hasPartialInput: boolean;
}

export function WeekResults({ result, hasPartialInput }: Props) {
  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/20 px-4 py-6 text-sm text-muted-foreground"
        role="status"
      >
        {hasPartialInput
          ? 'Fix validation errors to see a result.'
          : 'Select a starting day and last day to calculate weeks.'}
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
        <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
          {(
            [
              ['Total days', result.totalDays],
              ['Complete weeks', result.completeWeeks],
              ['Remaining days', result.remainingDays],
            ] as const
          ).map(([label, value]) => (
            <div
              key={label}
              className="rounded-xl border border-border bg-white px-3 py-3 text-center"
            >
              <p className="text-[11px] uppercase tracking-wide text-muted-foreground">
                {label}
              </p>
              <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-accent">
                {value}
              </p>
            </div>
          ))}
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
