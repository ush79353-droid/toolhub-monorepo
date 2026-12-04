'use client';

import { formatWorkingDaysResult } from './calculation';
import type { WorkingDaysResult } from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

interface Props {
  result: WorkingDaysResult | null;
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

export function WorkingDaysResults({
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
        Select a start and end date to calculate working days.
      </div>
    );
  }

  const showWeekend =
    result.mode === 'exclude-weekends' || result.mode === 'all-days';
  const showSundays =
    result.mode === 'exclude-sundays' || result.mode === 'all-days';

  return (
    <div className="space-y-4" aria-live="polite">
      <div className="rounded-2xl border border-border bg-muted/20 p-4 text-center">
        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          Working Days
        </p>
        <p className="mt-2 text-4xl font-semibold tabular-nums text-accent">
          {formatWorkingDaysResult(result)}
        </p>
        <p className="mt-2 text-xs text-muted-foreground">{result.rangeLabel}</p>
        <p className="mt-1 text-xs text-muted-foreground">{result.modeLabel}</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Metric
          label="Total calendar days"
          value={result.totalCalendarDays.toLocaleString('en-US')}
        />
        <Metric
          label="Working days"
          value={result.businessDays.toLocaleString('en-US')}
        />
        {showWeekend ? (
          <Metric
            label="Weekend days excluded"
            value={String(result.weekendDays)}
          />
        ) : null}
        {showSundays || result.mode === 'exclude-weekends' ? (
          <Metric label="Sundays" value={String(result.sundayCount)} />
        ) : null}
        <Metric
          label="Holidays excluded"
          value={String(result.holidayCount)}
        />
        <Metric
          label="Total excluded days"
          value={result.excludedDays.toLocaleString('en-US')}
        />
      </div>

      <div className="rounded-xl border border-border bg-muted/10 px-3 py-3">
        <button
          type="button"
          className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
          onClick={onToggleDetails}
          aria-expanded={detailsOpen}
        >
          Notes
          <span className="text-xs font-normal text-muted-foreground">
            {detailsOpen ? 'Hide' : 'Show'}
          </span>
        </button>
        {detailsOpen ? (
          <div className="mt-3 space-y-2 text-sm text-muted-foreground">
            <p>{MODEL_NOTE}</p>
            <p className="text-xs">{DISCLAIMER}</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
