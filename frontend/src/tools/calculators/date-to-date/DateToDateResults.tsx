'use client';

import type { DateToDateResult } from './types';

interface Props {
  result: DateToDateResult | null;
  moreOpen: boolean;
  onToggleMore: () => void;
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

export function DateToDateResults({
  result,
  moreOpen,
  onToggleMore,
}: Props) {
  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/20 px-4 py-6 text-sm text-muted-foreground"
        role="status"
      >
        Enter a start date and an end date to see the time between them.
      </div>
    );
  }

  return (
    <div className="space-y-4" aria-live="polite">
      <div className="rounded-2xl border border-border bg-muted/20 p-4">
        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          Time between two dates
        </p>
        <p className="mt-1 text-2xl font-semibold text-accent">
          {result.primaryLabel}
        </p>
        {result.datesReversed ? (
          <p className="mt-1 text-xs text-muted-foreground">
            End date is earlier than start — duration uses chronological order.
          </p>
        ) : null}
      </div>

      <div className="grid gap-3 grid-cols-3">
        <Metric label="Years" value={String(result.years)} />
        <Metric label="Months" value={String(result.months)} />
        <Metric label="Days" value={String(result.days)} />
      </div>

      <div className="rounded-xl border border-border bg-muted/10 px-3 py-3">
        <button
          type="button"
          className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
          onClick={onToggleMore}
          aria-expanded={moreOpen}
        >
          More data?
          <span aria-hidden className="text-xs font-normal text-muted-foreground">
            {moreOpen ? '▴' : '▾'}
          </span>
        </button>
        {moreOpen ? (
          <div className="mt-3 space-y-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <Metric
                label="Total days"
                value={result.totalDays.toLocaleString('en-US')}
              />
              <Metric
                label="Total weeks"
                value={`${result.totalWeeks.toLocaleString('en-US')} (+${result.remainingDays}d)`}
              />
              <Metric
                label="Completed months"
                value={result.totalMonths.toLocaleString('en-US')}
              />
              <Metric
                label="Completed years"
                value={result.totalYears.toLocaleString('en-US')}
              />
              <Metric
                label="Total hours"
                value={result.totalHours.toLocaleString('en-US')}
              />
              <Metric
                label="Total minutes"
                value={result.totalMinutes.toLocaleString('en-US')}
              />
              <Metric label="Start weekday" value={result.startWeekday} />
              <Metric label="End weekday" value={result.endWeekday} />
              <Metric label="Start month" value={result.startMonth} />
              <Metric label="End month" value={result.endMonth} />
              <Metric
                label="Crosses leap day"
                value={result.crossesLeapYear ? 'Yes' : 'No'}
              />
              <Metric label="Leap days" value={String(result.leapDays)} />
            </div>
            <p className="text-xs text-muted-foreground">{result.modelNote}</p>
            <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
