'use client';

import type { CalendarCalculatorResult } from './types';

interface Props {
  result: CalendarCalculatorResult | null;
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

export function CalendarResults({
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
        Enter a start date and whole-number years, months, weeks, and days to
        calculate the end date.
      </div>
    );
  }

  return (
    <div className="space-y-4" aria-live="polite">
      <div>
        <label
          className="mb-1.5 block text-[13px] font-medium text-accent"
          htmlFor="cal-end"
        >
          End date
        </label>
        <input
          id="cal-end"
          type="date"
          className="h-11 w-full rounded-lg border border-border bg-muted/20 px-3 text-sm text-accent"
          value={result.endDateIso}
          readOnly
          aria-readonly="true"
        />
      </div>

      <div className="rounded-2xl border border-border bg-muted/20 p-4">
        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          Calculated date
        </p>
        <p className="mt-1 text-2xl font-semibold text-accent">
          {result.formattedDate}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          ISO {result.endDateIso} · {result.dayOfWeek}
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Metric label="Start" value={result.startDateLabel} />
        <Metric
          label="Operation"
          value={result.operation === 'add' ? 'Add' : 'Subtract'}
        />
        <Metric
          label="Day difference"
          value={result.totalDays.toLocaleString('en-US')}
        />
        <Metric
          label="Absolute weeks"
          value={`${result.totalWeeks.toLocaleString('en-US')} (+${result.weekRemainderDays}d)`}
        />
      </div>

      <div className="rounded-xl border border-border bg-muted/10 px-3 py-3">
        <button
          type="button"
          className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
          onClick={onToggleDetails}
          aria-expanded={detailsOpen}
        >
          Calculation summary
          <span className="text-xs font-normal text-muted-foreground">
            {detailsOpen ? 'Hide' : 'Show'}
          </span>
        </button>
        {detailsOpen ? (
          <div className="mt-3 space-y-2 text-sm text-muted-foreground">
            <p>
              Years {result.years} · Months {result.months} · Weeks{' '}
              {result.weeks} · Days {result.days}
            </p>
            <p>{result.modelNote}</p>
            <p className="text-xs">{result.disclaimer}</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
