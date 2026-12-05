'use client';

import type { DayOfYearResult, PresentDateInfo } from './types';

interface Props {
  present: PresentDateInfo;
  result: DayOfYearResult | null;
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-white px-3 py-2.5">
      <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <p className="mt-0.5 text-lg font-semibold tabular-nums text-accent">
        {value}
      </p>
    </div>
  );
}

export function DayOfTheYearResults({ present, result }: Props) {
  return (
    <div className="space-y-4" aria-live="polite">
      <div className="rounded-2xl border border-border bg-muted/20 p-4">
        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          The present date is…
        </p>
        <p className="mt-1 text-lg font-semibold text-accent">
          {present.dateLabel}
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          {present.summaryLine}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          {present.remainingLine}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          {present.year} has {present.totalDaysInYear} days
          {present.isLeapYear ? ' (leap year)' : ''}.
        </p>
      </div>

      {!result ? (
        <div
          className="rounded-xl border border-dashed border-border bg-muted/20 px-4 py-6 text-sm text-muted-foreground"
          role="status"
        >
          Select a valid date to see its day-of-year number.
        </div>
      ) : (
        <>
          <div className="rounded-2xl border border-border bg-muted/20 p-4">
            <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
              Day of the year
            </p>
            <p className="mt-1 text-2xl font-semibold text-accent">
              Day {result.dayOfYear}
            </p>
            <p className="mt-1 text-sm text-accent">
              {result.weekday}, {result.selectedDateLabel}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              {result.ordinalLabel}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {result.remainingLabel}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <Metric label="Year" value={String(result.year)} />
            <Metric
              label="Total days"
              value={String(result.totalDaysInYear)}
            />
            <Metric
              label="Leap year"
              value={result.isLeapYear ? 'Yes' : 'No'}
            />
            <Metric
              label="Days remaining"
              value={String(result.daysRemaining)}
            />
            <Metric
              label="Days elapsed"
              value={String(result.daysElapsed)}
            />
            <Metric
              label="Progress"
              value={`${result.progressPercent}%`}
            />
          </div>

          <div
            className="h-2 overflow-hidden rounded-full bg-muted"
            role="progressbar"
            aria-valuenow={result.progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Progress through year"
          >
            <div
              className="h-full rounded-full bg-primary"
              style={{
                width: `${Math.min(100, Math.max(0, result.progressPercent))}%`,
              }}
            />
          </div>

          <p className="text-xs text-muted-foreground">{result.modelNote}</p>
          <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
        </>
      )}
    </div>
  );
}
