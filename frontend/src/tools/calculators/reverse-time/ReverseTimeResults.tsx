'use client';

import type { ReverseTimeResult } from './types';

interface Props {
  result: ReverseTimeResult | null;
  hasPartialInput: boolean;
}

export function ReverseTimeResults({ result, hasPartialInput }: Props) {
  if (!result || result.fieldResults.length === 0) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/20 px-4 py-6 text-sm text-muted-foreground"
        role="status"
      >
        {hasPartialInput
          ? 'Enter a valid positive frequency in at least one field. Zero is not allowed (interval would be infinite).'
          : 'Enter events per year, month, week, day, hour, minute, or second to calculate the interval between events.'}
      </div>
    );
  }

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-2xl border border-border bg-muted/20 p-4">
        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          Reverse time (interval)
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

      {result.fieldResults.map((fr) => (
        <div
          key={fr.unit}
          className="rounded-xl border border-border bg-white px-4 py-3"
        >
          <p className="text-sm font-semibold text-accent">
            {fr.label}: {fr.inputValue}
            {fr.unit === 'year'
              ? '/yr'
              : fr.unit === 'month'
                ? '/mo'
                : fr.unit === 'week'
                  ? '/wk'
                  : fr.unit === 'day'
                    ? '/day'
                    : fr.unit === 'hour'
                      ? '/hr'
                      : fr.unit === 'minute'
                        ? '/min'
                        : '/sec'}
          </p>
          <p className="mt-1 text-sm text-accent">{fr.primaryLine}</p>
          <p className="mt-1 text-xs text-muted-foreground">
            ≈ {fr.frequencyHz.toPrecision(6)} Hz (events per second) ·{' '}
            {fr.secondsPerOccurrence.toPrecision(6)} s between events
          </p>
          <details className="mt-2">
            <summary className="cursor-pointer text-xs font-medium text-primary">
              Other unit equivalents
            </summary>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-muted-foreground">
              {fr.equivalentLines.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </details>
        </div>
      ))}

      <p className="text-xs text-muted-foreground">{result.modelNote}</p>
      <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
    </div>
  );
}
