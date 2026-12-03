'use client';

import type { DayCounterResult } from './types';

interface Props {
  result: DayCounterResult | null;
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

export function DayCounterResults({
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
        Enter From and To dates to count days between them.
      </div>
    );
  }

  return (
    <div className="space-y-4" aria-live="polite">
      <div className="rounded-2xl border border-border bg-muted/20 p-4">
        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          Day counter result
        </p>
        <p className="mt-1 text-2xl font-semibold text-accent">
          {result.primaryLabel}
        </p>
        {result.datesReversed ? (
          <p className="mt-1 text-xs text-muted-foreground">
            To is earlier than From — counts use chronological order.
          </p>
        ) : null}
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <Metric
          label="Total days"
          value={result.totalDays.toLocaleString('en-US')}
        />
        <Metric label="Weeks" value={String(result.completedWeeks)} />
        <Metric
          label="Remaining days"
          value={String(result.remainingDays)}
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Metric
          label="Working days"
          value={result.workingDaysCount.toLocaleString('en-US')}
        />
        <Metric
          label="Working weeks"
          value={`${result.workingWeeks} (+${result.workingRemainderDays}d)`}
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
              label="Completed months"
              value={result.totalMonths.toLocaleString('en-US')}
            />
            <Metric
              label="Completed years"
              value={result.totalYears.toLocaleString('en-US')}
            />
            <Metric
              label="Non-working days"
              value={result.weekendDays.toLocaleString('en-US')}
            />
            <Metric
              label="Holiday exclusions"
              value={String(result.holidayDays)}
            />
            <Metric
              label="Custom exclusions"
              value={String(result.customExcludedDays)}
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
