'use client';

import { round2 } from './calculation';
import type { ActivityCalorieBreakdown, TVAlternativesResult } from './types';

interface Props {
  result: TVAlternativesResult | null;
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
            width: `${Math.min(100, (value / Math.max(max, 1e-9)) * 100)}%`,
          }}
        />
      </div>
    </li>
  );
}

function CalBlock({
  title,
  data,
}: {
  title: string;
  data: ActivityCalorieBreakdown | null;
}) {
  if (!data) {
    return (
      <p className="text-xs text-muted-foreground">
        {title}: enter weight to estimate calories.
      </p>
    );
  }
  return (
    <div className="rounded-lg border border-border bg-muted/10 px-3 py-2 text-xs text-muted-foreground">
      <p className="font-medium text-accent">{title}</p>
      <p className="mt-1">
        {data.hoursPerWeek} h/week · MET {data.met} · incremental ~
        {data.incrementalWeeklyKcal} kcal/week · yearly energy-equiv ~
        {data.theoreticalKgEquivYear} kg (illustrative, not guaranteed loss)
      </p>
    </div>
  );
}

export function TVAlternativesResults({ result }: Props) {
  if (!result) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground">
        Enter TV habits to estimate reclaimed time and alternatives.
      </div>
    );
  }

  const timeMax = Math.max(result.weeklyTVHours, result.reclaimedWeeklyHours, 1);
  const cycleData =
    result.planMode === 'explore' ? result.exploreCycling : result.cycling;
  const walkData =
    result.planMode === 'explore' ? result.exploreWalkJog : result.walkJog;

  const calorieBars = [
    { label: 'Cycling', value: cycleData?.incrementalWeeklyKcal ?? 0 },
    { label: 'Walk/jog/run', value: walkData?.incrementalWeeklyKcal ?? 0 },
  ];
  const calMax = Math.max(1, ...calorieBars.map((r) => r.value));

  const allocPct =
    result.planMode === 'allocate'
      ? [
          { label: 'Cycling', value: (result.cyclingHoursWeek / Math.max(result.reclaimedWeeklyHours, 1e-9)) * 100 },
          { label: 'Walk/jog', value: (result.walkJogHoursWeek / Math.max(result.reclaimedWeeklyHours, 1e-9)) * 100 },
          { label: 'Reading', value: (result.readingHoursWeek / Math.max(result.reclaimedWeeklyHours, 1e-9)) * 100 },
          { label: 'Learning', value: (result.learningHoursWeek / Math.max(result.reclaimedWeeklyHours, 1e-9)) * 100 },
          { label: result.customActivityName, value: (result.customHoursWeek / Math.max(result.reclaimedWeeklyHours, 1e-9)) * 100 },
          { label: 'Unallocated', value: result.unallocatedPercent },
        ]
      : [];

  return (
    <div className="space-y-4" aria-live="polite">
      <div className="rounded-xl border border-border bg-accent px-4 py-4 text-white sm:px-5">
        <p className="text-xs font-medium uppercase tracking-wide text-white/80">
          Reclaimed time
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums sm:text-3xl">
          {result.reclaimedWeeklyHours} h / week
        </p>
        <p className="mt-1 text-sm text-white/85">
          ≈ {result.reclaimedYearlyHours} h / year · {result.reclaimedFullDays}{' '}
          full days · {result.reductionPercentEffective}% of current TV time
        </p>
      </div>

      <p className="text-sm text-muted-foreground">
        By reducing TV watching, you could free up approximately{' '}
        <span className="font-semibold text-accent">
          {result.reclaimedWeeklyHours} hours per week
        </span>
        , or{' '}
        <span className="font-semibold text-accent">
          {result.reclaimedYearlyHours} hours per year
        </span>
        , for other activities.
      </p>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Metric label="Weekly TV" value={`${result.weeklyTVHours} h`} />
        <Metric label="Yearly TV" value={`${result.yearlyTVHours} h`} />
        <Metric
          label="Monthly reclaim"
          value={`${result.reclaimedMonthlyHours} h`}
        />
        <Metric label="Books / year" value={String(result.booksPerYear)} />
      </div>

      <div
        className="rounded-xl border border-border bg-white px-3 py-3 sm:px-4"
        role="img"
        aria-label="Current TV time versus reclaimed time"
      >
        <p className="text-sm font-semibold text-accent">
          Current TV vs reclaimed (weekly hours)
        </p>
        <ul className="mt-3 space-y-2">
          <BarRow
            label="Current TV"
            value={result.weeklyTVHours}
            max={timeMax}
            suffix=" h"
          />
          <BarRow
            label="Reclaimed"
            value={result.reclaimedWeeklyHours}
            max={timeMax}
            suffix=" h"
          />
        </ul>
      </div>

      {result.planMode === 'allocate' ? (
        <div
          className="rounded-xl border border-border bg-white px-3 py-3 sm:px-4"
          role="img"
          aria-label="Reclaimed time allocation"
        >
          <p className="text-sm font-semibold text-accent">Time allocation</p>
          {result.allocationOverLimit ? (
            <p className="mt-2 text-xs text-destructive">
              Allocations exceed 100%.
            </p>
          ) : null}
          <ul className="mt-3 space-y-2">
            {allocPct.map((row) => (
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
      ) : (
        <p className="text-xs text-muted-foreground">
          Explore mode: each alternative below assumes 100% of reclaimed time
          (comparisons, not simultaneous).
        </p>
      )}

      <div className="space-y-2">
        <CalBlock title="Cycling" data={cycleData} />
        <CalBlock title="Walk / jog / run" data={walkData} />
      </div>

      {(cycleData || walkData) && (
        <div
          className="rounded-xl border border-border bg-white px-3 py-3 sm:px-4"
          role="img"
          aria-label="Weekly incremental calorie comparison"
        >
          <p className="text-sm font-semibold text-accent">
            Incremental kcal / week (vs TV baseline)
          </p>
          <ul className="mt-3 space-y-2">
            {calorieBars.map((row) => (
              <BarRow
                key={row.label}
                label={row.label}
                value={row.value}
                max={calMax}
                suffix=" kcal"
              />
            ))}
          </ul>
        </div>
      )}

      <div
        className="rounded-xl border border-border bg-white px-3 py-3 sm:px-4"
        role="img"
        aria-label="Yearly opportunity estimates with separate units"
      >
        <p className="text-sm font-semibold text-accent">
          Yearly opportunities (separate units)
        </p>
        <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
          <li>
            Exercise hours (reclaim): {result.reclaimedYearlyHours} h
            {result.planMode === 'explore' ? ' if all spent moving' : ''}
          </li>
          <li>
            Equivalent books:{' '}
            {result.planMode === 'explore'
              ? result.exploreReadingBooksYear
              : result.booksPerYear}
          </li>
          <li>
            Learning projects:{' '}
            {result.planMode === 'explore'
              ? result.exploreLearningProjectsYear
              : result.learningProjectsPerYear}
          </li>
        </ul>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <Metric
          label="Reading pages / week"
          value={String(result.readingPagesWeek)}
        />
        <Metric
          label="Learning h / year"
          value={String(result.learningHoursYear)}
        />
      </div>

      <p className="text-xs text-muted-foreground">{result.healthNote}</p>
      <p className="text-xs text-muted-foreground">{result.modelNote}</p>
      <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
    </div>
  );
}
