'use client';

import type { DayOfWeekResult } from './types';

interface Props {
  result: DayOfWeekResult | null;
}

export function DayOfTheWeekResults({ result }: Props) {
  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/20 px-4 py-6 text-sm text-muted-foreground"
        role="status"
      >
        Select a valid date to see the day of the week.
      </div>
    );
  }

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-2xl border border-border bg-muted/20 p-4">
        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          Day of the week
        </p>
        <p className="mt-1 text-2xl font-semibold text-accent">{result.weekday}</p>
        <p className="mt-2 text-sm text-muted-foreground">
          {result.selectedDateLabel}
        </p>
      </div>
      <p className="text-xs text-muted-foreground">{result.modelNote}</p>
      <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
    </div>
  );
}
