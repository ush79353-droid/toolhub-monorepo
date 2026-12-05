'use client';

import { formatLength } from './calculation';
import type { HairGrowthResult } from './types';

interface Props {
  result: HairGrowthResult | null;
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
  display,
}: {
  label: string;
  value: number;
  max: number;
  display: string;
}) {
  const pct = max > 0 ? Math.min(100, (value / max) * 100) : 0;
  return (
    <li>
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>{label}</span>
        <span>{display}</span>
      </div>
      <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-primary/80"
          style={{ width: `${pct}%` }}
          role="presentation"
        />
      </div>
    </li>
  );
}

export function HairGrowthResults({ result }: Props) {
  if (!result) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground">
        Enter a growth rate, duration, and current length to estimate growth and
        time to target.
      </div>
    );
  }

  const u = result.displayUnit;
  const lengthMax = Math.max(
    ...result.timeline.map((t) => t.estimatedLengthCm),
    result.estimatedFinalLengthCm,
    0.01
  );
  const rateMax = Math.max(
    result.comparison.fasterMonthlyCm,
    result.comparison.selectedMonthlyCm,
    result.comparison.slowerMonthlyCm,
    0.01
  );

  const progressPct =
    result.remainingGrowthCm != null &&
    result.remainingGrowthCm + result.estimatedFinalLengthCm > 0 &&
    !result.targetAlreadyReached
      ? Math.min(
          100,
          (result.estimatedFinalLengthCm /
            (result.estimatedFinalLengthCm + result.remainingGrowthCm)) *
            100
        )
      : result.targetAlreadyReached
        ? 100
        : null;

  return (
    <div className="space-y-4" aria-live="polite">
      <div className="rounded-xl border border-border bg-accent px-4 py-4 text-white sm:px-5">
        <p className="text-xs font-medium uppercase tracking-wide text-white/80">
          Estimated growth
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums sm:text-3xl">
          {formatLength(result.estimatedGrowthCm, u)}
        </p>
        <p className="mt-1 text-sm text-white/85">
          Final length ≈ {formatLength(result.estimatedFinalLengthCm, u)}
          {result.estimatedTimeToTargetMonths != null &&
          !result.targetAlreadyReached
            ? ` · ≈ ${result.estimatedTimeToTargetMonths.toFixed(1)} avg months to target`
            : result.targetAlreadyReached
              ? ' · target already reached'
              : ''}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Metric
          label="Per day"
          value={formatLength(result.dailyGrowthCm, u)}
        />
        <Metric
          label="Per week"
          value={formatLength(result.weeklyGrowthCm, u)}
        />
        <Metric
          label="Per avg month"
          value={formatLength(result.monthlyGrowthCm, u)}
        />
        <Metric
          label="Per avg year"
          value={formatLength(result.annualGrowthCm, u)}
        />
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Metric
          label="Remaining to target"
          value={
            result.remainingGrowthCm != null
              ? formatLength(result.remainingGrowthCm, u)
              : '—'
          }
        />
        <Metric
          label="Time to target"
          value={
            result.estimatedTimeToTargetMonths != null
              ? `${result.estimatedTimeToTargetMonths.toFixed(1)} mo`
              : '—'
          }
        />
        <Metric
          label="Est. target date"
          value={result.estimatedTargetDate ?? '—'}
        />
        <Metric
          label="Days to target"
          value={
            result.estimatedTimeToTargetDays != null
              ? result.estimatedTimeToTargetDays.toFixed(0)
              : '—'
          }
        />
      </div>

      {progressPct != null ? (
        <div className="rounded-xl border border-border bg-white px-3 py-3 sm:px-4">
          <p className="text-sm font-semibold text-accent">
            Progress toward target (at period end)
          </p>
          <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-primary/80"
              style={{ width: `${progressPct}%` }}
              role="img"
              aria-label={`About ${progressPct.toFixed(0)} percent of the way from start length toward target after the selected period`}
            />
          </div>
        </div>
      ) : null}

      {result.haircutCount != null && result.netGrowthAfterHaircutsCm != null ? (
        <div className="rounded-xl border border-border bg-white px-3 py-3 text-sm text-accent sm:px-4">
          <p className="font-semibold">After planned haircuts</p>
          <p className="mt-1 text-muted-foreground">
            {result.haircutCount} cut(s) · net growth{' '}
            {formatLength(result.netGrowthAfterHaircutsCm, u)} · final ≈{' '}
            {formatLength(result.estimatedFinalAfterHaircutsCm ?? 0, u)}
          </p>
        </div>
      ) : null}

      <div className="rounded-xl border border-border bg-white px-3 py-3 sm:px-4">
        <p className="text-sm font-semibold text-accent">
          Length timeline (avg months)
        </p>
        <ul className="mt-3 space-y-2" aria-label="Hair length over time">
          {result.timeline.map((t) => (
            <BarRow
              key={t.elapsedMonths}
              label={`${t.elapsedMonths} mo`}
              value={t.estimatedLengthCm}
              max={lengthMax}
              display={formatLength(t.estimatedLengthCm, u)}
            />
          ))}
        </ul>
      </div>

      <div className="rounded-xl border border-border bg-white px-3 py-3 sm:px-4">
        <p className="text-sm font-semibold text-accent">
          Illustrative rate comparison (cm / avg month)
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          ±30% of your entered rate for planning contrast—not medical norms.
        </p>
        <ul className="mt-3 space-y-2" aria-label="Growth rate comparison">
          <BarRow
            label="Slower (−30%)"
            value={result.comparison.slowerMonthlyCm}
            max={rateMax}
            display={formatLength(result.comparison.slowerMonthlyCm, 'cm')}
          />
          <BarRow
            label="Your rate"
            value={result.comparison.selectedMonthlyCm}
            max={rateMax}
            display={formatLength(result.comparison.selectedMonthlyCm, 'cm')}
          />
          <BarRow
            label="Faster (+30%)"
            value={result.comparison.fasterMonthlyCm}
            max={rateMax}
            display={formatLength(result.comparison.fasterMonthlyCm, 'cm')}
          />
        </ul>
      </div>

      <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
        {result.recommendations.map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ul>
      <p className="text-xs text-muted-foreground">{result.modelNote}</p>
      <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
    </div>
  );
}
