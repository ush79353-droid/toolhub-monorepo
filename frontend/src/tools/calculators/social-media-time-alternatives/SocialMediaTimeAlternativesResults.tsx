'use client';

import { round2 } from './calculation';
import type { SocialMediaTimeAlternativesResult } from './types';

interface Props {
  result: SocialMediaTimeAlternativesResult | null;
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-white px-3 py-3">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 text-lg font-semibold tabular-nums text-accent">
        {value}
      </p>
    </div>
  );
}

function BarRow({
  label,
  value,
  max,
  suffix,
}: {
  label: string;
  value: number;
  max: number;
  suffix: string;
}) {
  return (
    <li>
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>{label}</span>
        <span>
          {round2(value)}
          {suffix}
        </span>
      </div>
      <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-primary/80"
          style={{
            width: `${Math.min(100, (Math.abs(value) / Math.max(max, 1e-9)) * 100)}%`,
          }}
        />
      </div>
    </li>
  );
}

export function SocialMediaTimeAlternativesResults({ result }: Props) {
  if (!result) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground">
        Enter usage and reduction settings to explore alternative-time
        estimates.
      </div>
    );
  }

  const usageMax = Math.max(result.totalHours, result.remainingHours, 1);
  const activityHours = [
    { label: 'Reading', value: result.readingHours },
    { label: 'Project', value: result.projectHours },
    { label: 'Fitness', value: result.fitnessHours },
    { label: 'Language', value: result.languageHours },
    { label: 'Guitar', value: result.guitarHours },
    { label: result.customName, value: result.customHours },
  ];
  const activityMax = Math.max(1, ...activityHours.map((r) => r.value));

  const pctRows = [
    { label: 'Reading', value: result.readingMinutes > 0 ? (result.readingMinutes / Math.max(result.reclaimedMinutes, 1e-9)) * 100 : 0 },
    { label: 'Project', value: result.projectMinutes > 0 ? (result.projectMinutes / Math.max(result.reclaimedMinutes, 1e-9)) * 100 : 0 },
    { label: 'Fitness', value: result.fitnessMinutes > 0 ? (result.fitnessMinutes / Math.max(result.reclaimedMinutes, 1e-9)) * 100 : 0 },
    { label: 'Language', value: result.languageMinutes > 0 ? (result.languageMinutes / Math.max(result.reclaimedMinutes, 1e-9)) * 100 : 0 },
    { label: 'Guitar', value: result.guitarMinutes > 0 ? (result.guitarMinutes / Math.max(result.reclaimedMinutes, 1e-9)) * 100 : 0 },
    {
      label: result.customName,
      value:
        result.customMinutes > 0
          ? (result.customMinutes / Math.max(result.reclaimedMinutes, 1e-9)) * 100
          : 0,
    },
    { label: 'Unallocated', value: result.unallocatedPercent },
  ];

  return (
    <div className="space-y-4" aria-live="polite">
      <div className="rounded-xl border border-border bg-accent px-4 py-4 text-white sm:px-5">
        <p className="text-xs font-medium uppercase tracking-wide text-white/80">
          Potential reclaimed time
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums sm:text-3xl">
          {result.reclaimedHours} h
        </p>
        <p className="mt-1 text-sm text-white/85">
          {result.reclaimedMinutes} min over ≈ {result.periodDays} days ·{' '}
          {result.reductionPercent}% reduction
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Metric label="Daily usage" value={`${result.dailyMinutes} min`} />
        <Metric label="Hours / week" value={String(result.hoursPerWeek)} />
        <Metric label="Period total" value={`${result.totalHours} h`} />
        <Metric
          label="Target daily"
          value={`${result.targetDailyMinutes} min`}
        />
      </div>

      <div
        className="rounded-xl border border-border bg-white px-3 py-3 sm:px-4"
        role="img"
        aria-label="Current versus target social media time"
      >
        <p className="text-sm font-semibold text-accent">
          Current vs target (period hours)
        </p>
        <ul className="mt-3 space-y-2">
          <BarRow
            label="Current"
            value={result.totalHours}
            max={usageMax}
            suffix=" h"
          />
          <BarRow
            label="Target remaining"
            value={result.remainingHours}
            max={usageMax}
            suffix=" h"
          />
          <BarRow
            label="Reclaimed"
            value={result.reclaimedHours}
            max={usageMax}
            suffix=" h"
          />
        </ul>
      </div>

      <div
        className="rounded-xl border border-border bg-white px-3 py-3 sm:px-4"
        role="img"
        aria-label="Reclaimed time allocation percentages"
      >
        <p className="text-sm font-semibold text-accent">
          Reclaimed time allocation
        </p>
        {result.allocationOverLimit ? (
          <p className="mt-2 text-xs text-destructive">
            Allocations exceed 100%—adjust percentages.
          </p>
        ) : (
          <p className="mt-1 text-xs text-muted-foreground">
            Unallocated: {result.unallocatedPercent}%
          </p>
        )}
        <ul className="mt-3 space-y-2">
          {pctRows.map((row) => (
            <BarRow
              key={row.label}
              label={row.label}
              value={row.value}
              max={100}
              suffix="%"
            />
          ))}
        </ul>
      </div>

      <div
        className="rounded-xl border border-border bg-white px-3 py-3 sm:px-4"
        role="img"
        aria-label="Hours allocated to each activity"
      >
        <p className="text-sm font-semibold text-accent">
          Activity hours (comparable units)
        </p>
        <ul className="mt-3 space-y-2">
          {activityHours.map((row) => (
            <BarRow
              key={row.label}
              label={row.label}
              value={row.value}
              max={activityMax}
              suffix=" h"
            />
          ))}
        </ul>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        <Metric
          label="Reading pages"
          value={String(result.readingPages)}
        />
        <Metric label="Books equiv." value={String(result.readingBooks)} />
        <Metric
          label="Project equiv."
          value={String(result.projectEquivalents)}
        />
        <Metric
          label="Fitness kcal (est.)"
          value={String(result.fitnessCalories)}
        />
        <Metric
          label="Language goal %"
          value={`${result.languageProgressPercent}%`}
        />
        <Metric
          label="Guitar goal %"
          value={`${result.guitarProgressPercent}%`}
        />
        <Metric
          label={`${result.customName} sessions`}
          value={String(result.customSessions)}
        />
        <Metric
          label="Full days equiv."
          value={String(result.totalDays)}
        />
        <Metric
          label="% of period awake-ish"
          value={`${result.percentOfPeriod}%`}
        />
      </div>

      <p className="text-xs text-muted-foreground">{result.modelNote}</p>
      <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
    </div>
  );
}
