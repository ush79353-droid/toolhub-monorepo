'use client';

import { formatDuration } from './calculation';
import type { EightHourShiftResult } from './types';

interface Props {
  result: EightHourShiftResult | null;
}

function Metric({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-white px-3 py-2.5">
      <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <p className="mt-0.5 text-lg font-semibold tabular-nums text-accent">
        {value}
      </p>
      {hint ? (
        <p className="mt-0.5 text-xs text-muted-foreground">{hint}</p>
      ) : null}
    </div>
  );
}

export function EightHourShiftResults({ result }: Props) {
  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/20 px-4 py-6 text-sm text-muted-foreground"
        role="status"
      >
        Enter start time, duration, and breaks to see the shift end.
      </div>
    );
  }

  return (
    <div className="space-y-4" aria-live="polite">
      <div className="rounded-2xl border border-border bg-muted/20 p-4">
        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          Shift end
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
          {result.endTimeLabel}
          {result.dayOffset > 0 ? (
            <span className="ml-2 text-base font-medium text-muted-foreground">
              (+{result.dayOffset} day{result.dayOffset === 1 ? '' : 's'})
            </span>
          ) : null}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Starts {result.startTimeLabel}
          {result.startDate ? ` · ${result.startDate}` : ''}
          {result.endDate ? ` → ${result.endDate}` : ''}
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Metric
          label="Paid working time"
          value={formatDuration(result.paidWorkingMinutes)}
        />
        <Metric
          label="Total elapsed"
          value={formatDuration(result.totalElapsedMinutes)}
        />
        <Metric
          label="Unpaid break"
          value={formatDuration(result.unpaidBreakMinutes)}
        />
        <Metric
          label="Paid break"
          value={formatDuration(result.paidBreakMinutes)}
        />
        <Metric
          label="Mode"
          value={
            result.calculationMode === 'paid-working-hours'
              ? 'Paid working hours'
              : 'Total elapsed duration'
          }
        />
        <Metric
          label="Day offset"
          value={String(result.dayOffset)}
          hint={
            result.dayOffset > 0
              ? 'Ends on a later calendar day'
              : 'Same calendar day'
          }
        />
      </div>

      {result.weeklyPaidMinutes != null ? (
        <div className="grid gap-3 sm:grid-cols-2">
          <Metric
            label="Weekly paid"
            value={formatDuration(result.weeklyPaidMinutes)}
          />
          <Metric
            label="Weekly unpaid breaks"
            value={formatDuration(result.weeklyUnpaidBreakMinutes ?? 0)}
          />
          <Metric
            label="Weekly elapsed"
            value={formatDuration(result.weeklyElapsedMinutes ?? 0)}
          />
          <Metric
            label="Est. monthly paid"
            value={formatDuration(result.monthlyPaidMinutes ?? 0)}
            hint="Weekly × 52 ÷ 12 (illustrative)"
          />
          {result.averageDailyPaidMinutes != null ? (
            <Metric
              label="Avg daily paid"
              value={formatDuration(result.averageDailyPaidMinutes)}
            />
          ) : null}
        </div>
      ) : null}

      <ul className="list-disc space-y-1 pl-5 text-xs text-muted-foreground">
        {result.recommendations.map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ul>
      <p className="text-xs text-muted-foreground">{result.modelNote}</p>
      <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
    </div>
  );
}
