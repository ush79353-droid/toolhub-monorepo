'use client';

import {
  formatDecimalHours,
  formatDecimalMinutes,
} from './calculation';
import type { AddTimeResult } from './types';

interface Props {
  result: AddTimeResult | null;
  breakdownOpen: boolean;
  onToggleBreakdown: () => void;
}

function Metric({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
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

export function AddTimeResults({
  result,
  breakdownOpen,
  onToggleBreakdown,
}: Props) {
  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/20 px-4 py-6 text-sm text-muted-foreground"
        role="status"
      >
        Enter valid non-negative hours, minutes, and seconds to see the total.
      </div>
    );
  }

  return (
    <div className="space-y-4" aria-live="polite">
      <div className="rounded-2xl border border-border bg-muted/20 p-4">
        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          Total time
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
          {result.formattedPrimary}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Normalized: {result.formattedHms}
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <Metric
          label="Decimal hours"
          value={formatDecimalHours(result.totalSeconds)}
        />
        <Metric
          label="Decimal minutes"
          value={formatDecimalMinutes(result.totalSeconds)}
        />
        <Metric
          label="Total seconds"
          value={result.totalSeconds.toLocaleString('en-US')}
        />
      </div>

      {result.convertSummary ? (
        <p className="rounded-xl border border-border bg-white px-3 py-2 text-sm text-accent">
          {result.convertSummary}
        </p>
      ) : null}

      <div className="rounded-xl border border-border bg-muted/10 px-3 py-3">
        <button
          type="button"
          className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
          onClick={onToggleBreakdown}
          aria-expanded={breakdownOpen}
        >
          Calculation breakdown
          <span className="text-xs font-normal text-muted-foreground">
            {breakdownOpen ? 'Hide' : 'Show'}
          </span>
        </button>
        {breakdownOpen ? (
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-accent">
            {result.breakdown.map((step) => (
              <li key={step.title}>
                <span className="font-medium">{step.title}: </span>
                <span className="text-muted-foreground">{step.detail}</span>
              </li>
            ))}
          </ol>
        ) : null}
      </div>

      <p className="text-xs text-muted-foreground">{result.modelNote}</p>
    </div>
  );
}
