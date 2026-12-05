'use client';

import { formatGrams, formatMl, formatMoney } from './calculation';
import type { SunscreenResult } from './types';

interface Props {
  result: SunscreenResult | null;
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

export function SunscreenResults({ result }: Props) {
  if (!result) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground">
        Enter height, weight, coverage, and outdoor time to estimate sunscreen
        quantity.
      </div>
    );
  }

  const qtyMax = Math.max(
    result.sunscreenPerApplicationMl,
    result.sunscreenPerDayMl,
    result.totalSunscreenMl,
    0.01
  );

  return (
    <div className="space-y-4" aria-live="polite">
      <div className="rounded-xl border border-border bg-accent px-4 py-4 text-white sm:px-5">
        <p className="text-xs font-medium uppercase tracking-wide text-white/80">
          Per application
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums sm:text-3xl">
          {formatGrams(result.sunscreenPerApplicationGrams)}
        </p>
        <p className="mt-1 text-sm text-white/85">
          ≈ {formatMl(result.sunscreenPerApplicationMl)} · BSA{' '}
          {result.bodySurfaceAreaM2.toFixed(2)} m² · exposed{' '}
          {(result.exposedFraction * 100).toFixed(0)}% ·{' '}
          {result.applicationsPerDay} apps/day
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Metric
          label="Exposed area"
          value={`${result.exposedAreaM2.toFixed(3)} m²`}
        />
        <Metric
          label="Daily need"
          value={formatGrams(result.sunscreenPerDayGrams)}
        />
        <Metric
          label="Period total"
          value={formatGrams(result.totalSunscreenGrams)}
        />
        <Metric
          label="Packages to buy"
          value={String(result.packagesNeeded)}
        />
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Metric label="Daily volume" value={formatMl(result.sunscreenPerDayMl)} />
        <Metric label="Total volume" value={formatMl(result.totalSunscreenMl)} />
        <Metric label="Leftover (vol)" value={formatMl(result.remainingMl)} />
        <Metric
          label="Leftover (mass)"
          value={formatGrams(result.remainingGrams)}
        />
      </div>

      {result.totalPackageCost != null ? (
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          <Metric
            label="Cost / application"
            value={formatMoney(
              result.costPerApplication ?? 0,
              result.currency
            )}
          />
          <Metric
            label="Cost / day (use)"
            value={formatMoney(result.costPerDay ?? 0, result.currency)}
          />
          <Metric
            label="Consumption value"
            value={formatMoney(result.consumptionValue ?? 0, result.currency)}
          />
          <Metric
            label="Package purchase"
            value={formatMoney(result.totalPackageCost, result.currency)}
          />
        </div>
      ) : null}

      <div className="rounded-xl border border-border bg-white px-3 py-3 sm:px-4">
        <p className="text-sm font-semibold text-accent">Quantity overview</p>
        <ul className="mt-3 space-y-2" aria-label="Sunscreen quantity chart">
          <BarRow
            label="Per application"
            value={result.sunscreenPerApplicationMl}
            max={qtyMax}
            display={formatMl(result.sunscreenPerApplicationMl)}
          />
          <BarRow
            label="Per day"
            value={result.sunscreenPerDayMl}
            max={qtyMax}
            display={formatMl(result.sunscreenPerDayMl)}
          />
          <BarRow
            label="Full period"
            value={result.totalSunscreenMl}
            max={qtyMax}
            display={formatMl(result.totalSunscreenMl)}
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
