'use client';

import type { TimeBetweenDatesResult } from './types';

interface Props {
  result: TimeBetweenDatesResult | null;
  detailsOpen: boolean;
  onToggleDetails: () => void;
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

export function TimeBetweenDatesResults({
  result,
  detailsOpen,
  onToggleDetails,
}: Props) {
  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/20 px-4 py-6 text-sm text-muted-foreground"
        role="status"
      >
        Enter From and To dates to calculate the time between them.
      </div>
    );
  }

  return (
    <div className="space-y-4" aria-live="polite">
      <div className="rounded-2xl border border-border bg-muted/20 p-4">
        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          Time between
        </p>
        <p className="mt-1 text-2xl font-semibold text-accent">
          {result.primaryLabel}
        </p>
      </div>

      <div className="rounded-2xl border border-border bg-muted/20 p-4">
        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          Working time
        </p>
        <p className="mt-1 text-xl font-semibold text-accent">
          {result.workingResultLabel}
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <Metric
          label="Total days"
          value={result.totalDays.toLocaleString('en-US')}
        />
        <Metric
          label="Hours"
          value={result.totalHours.toLocaleString('en-US')}
        />
        <Metric
          label="Minutes"
          value={result.totalMinutes.toLocaleString('en-US')}
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Metric
          label="Seconds"
          value={result.totalSeconds.toLocaleString('en-US')}
        />
        <Metric
          label="Weeks"
          value={`${result.completedWeeks} (+${result.remainingDays}d)`}
        />
      </div>

      <div className="rounded-xl border border-border bg-muted/10 px-3 py-3">
        <button
          type="button"
          className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
          onClick={onToggleDetails}
          aria-expanded={detailsOpen}
        >
          Date summary
          <span className="text-xs font-normal text-muted-foreground">
            {detailsOpen ? 'Hide' : 'Show'}
          </span>
        </button>
        {detailsOpen ? (
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <Metric label="From" value={result.fromDateLabel} />
            <Metric label="To" value={result.toDateLabel} />
            <Metric
              label="Exclusive days"
              value={result.exclusiveDays.toLocaleString('en-US')}
            />
            <Metric
              label="Inclusive days"
              value={result.inclusiveDays.toLocaleString('en-US')}
            />
            <Metric
              label="Weekdays"
              value={result.weekdayCalendarDays.toLocaleString('en-US')}
            />
            <Metric
              label="Weekend days"
              value={result.weekendCalendarDays.toLocaleString('en-US')}
            />
            <Metric
              label="Working days"
              value={result.businessDays.toLocaleString('en-US')}
            />
            <Metric
              label="Calendar duration"
              value={`${result.calendarYears}y ${result.calendarMonths}m ${result.calendarDaysRemainder}d`}
            />
            <p className="sm:col-span-2 text-xs text-muted-foreground">
              {result.modelNote}
            </p>
            <p className="sm:col-span-2 text-xs text-muted-foreground">
              {result.disclaimer}
            </p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
