'use client';

import { formatBusinessDaysResult } from './calculation';
import type { BusinessDaysResult } from './types';

interface Props {
  result: BusinessDaysResult | null;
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

export function BusinessDaysResults({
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
        Select a start and end date to calculate business days.
      </div>
    );
  }

  return (
    <div className="space-y-4" aria-live="polite">
      <div className="rounded-2xl border border-border bg-muted/20 p-4 text-center">
        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          The total number of business days
        </p>
        <p className="mt-2 text-4xl font-semibold tabular-nums text-accent">
          {formatBusinessDaysResult(result)}
        </p>
        <p className="mt-2 text-xs text-muted-foreground">{result.rangeLabel}</p>
        <p className="mt-1 text-xs text-muted-foreground">{result.modeLabel}</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Metric
          label="Calendar days"
          value={result.totalCalendarDays.toLocaleString('en-US')}
        />
        <Metric
          label="Excluded days"
          value={result.excludedDays.toLocaleString('en-US')}
        />
        <Metric label="Saturdays" value={String(result.saturdayCount)} />
        <Metric label="Sundays" value={String(result.sundayCount)} />
        <Metric label="Weekend days" value={String(result.weekendDays)} />
        <Metric
          label="Holidays excluded"
          value={String(result.holidayCount)}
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
            <p>{result.modelNote}</p>
            <p className="text-xs">{result.disclaimer}</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
