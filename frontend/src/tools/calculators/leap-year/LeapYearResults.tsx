'use client';

import type { LeapYearResult } from './types';

interface Props {
  result: LeapYearResult | null;
}

export function LeapYearResults({ result }: Props) {
  if (!result || (!result.single && !result.range)) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/20 px-4 py-6 text-sm text-muted-foreground"
        role="status"
      >
        Enter a year and/or a year range to see Gregorian leap-year results.
      </div>
    );
  }

  return (
    <div className="space-y-3" aria-live="polite">
      {result.single ? (
        <div className="rounded-2xl border border-border bg-muted/20 p-4">
          <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
            Year {result.single.year}
          </p>
          <p className="mt-1 text-2xl font-semibold text-accent">
            {result.single.statusLabel}
          </p>
          <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
            <li>
              {result.single.daysInYear} days · February{' '}
              {result.single.februaryDays}
            </li>
            <li>Next leap year: {result.single.nextLeapYear}</li>
          </ul>
        </div>
      ) : null}

      {result.range ? (
        <div className="rounded-2xl border border-border bg-muted/20 p-4">
          <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
            Range summary
          </p>
          <p className="mt-1 text-xl font-semibold text-accent">
            {result.range.totalLeapYears} leap / {result.range.commonYears}{' '}
            common
          </p>
        </div>
      ) : null}

      <p className="text-xs text-muted-foreground">{result.modelNote}</p>
      <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
    </div>
  );
}
