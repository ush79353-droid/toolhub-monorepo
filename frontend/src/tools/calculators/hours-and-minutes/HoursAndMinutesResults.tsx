'use client';

import type { HoursAndMinutesResult } from './types';

interface Props {
  result: HoursAndMinutesResult | null;
}

export function HoursAndMinutesResults({ result }: Props) {
  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/20 px-4 py-6 text-sm text-muted-foreground"
        role="status"
      >
        Fix validation errors to see the combined total and conversions.
      </div>
    );
  }

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-2xl border border-border bg-muted/20 p-4">
        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          Combined total
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
          {result.totalLabel}
        </p>
        <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
          <li>Decimal hours: {result.total.decimalHours}</li>
          <li>
            Total minutes: {result.total.totalMinutes.toLocaleString('en-US')}
          </li>
        </ul>
      </div>

      {result.converterSummary ? (
        <p className="rounded-xl border border-border bg-white px-3 py-2 text-sm text-accent">
          Converter: {result.converterSummary}
        </p>
      ) : null}

      <p className="text-xs text-muted-foreground">{result.modelNote}</p>
      <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
    </div>
  );
}
