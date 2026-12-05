'use client';

import { formatLiters, formatMoney } from './calculation';
import type { ShowerCostResult } from './types';

interface Props {
  result: ShowerCostResult | null;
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

export function ShowerCostResults({ result }: Props) {
  if (!result) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground">
        Enter household habits, flow rate, and tariffs to estimate shower water
        and costs.
      </div>
    );
  }

  const c = result.currency;
  const waterMax = Math.max(
    result.weeklyWaterLiters,
    result.monthlyWaterLiters,
    result.annualWaterLiters,
    0.01
  );
  const costMax = Math.max(
    result.waterSupplyCostPerShower,
    result.wastewaterCostPerShower,
    result.energyCostPerShower,
    0.01
  );
  const durMax = Math.max(
    ...result.durationTable.map((r) => r.waterLiters),
    0.01
  );

  return (
    <div className="space-y-4" aria-live="polite">
      <div className="rounded-xl border border-border bg-accent px-4 py-4 text-white sm:px-5">
        <p className="text-xs font-medium uppercase tracking-wide text-white/80">
          Cost per shower
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums sm:text-3xl">
          {formatMoney(result.totalCostPerShower, c)}
        </p>
        <p className="mt-1 text-sm text-white/85">
          {formatLiters(result.waterPerShowerLiters)} · heating ≈{' '}
          {result.heatingEnergyKWh.toFixed(2)} kWh · household daily{' '}
          {formatMoney(result.dailyHouseholdCost, c)}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Metric
          label="Water supply / shower"
          value={formatMoney(result.waterSupplyCostPerShower, c)}
        />
        <Metric
          label="Wastewater / shower"
          value={formatMoney(result.wastewaterCostPerShower, c)}
        />
        <Metric
          label="Energy / shower"
          value={formatMoney(result.energyCostPerShower, c)}
        />
        <Metric
          label="Heating energy"
          value={`${result.heatingEnergyKWh.toFixed(2)} kWh`}
        />
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Metric
          label="Daily household"
          value={formatMoney(result.dailyHouseholdCost, c)}
        />
        <Metric
          label="Weekly"
          value={formatMoney(result.weeklyHouseholdCost, c)}
        />
        <Metric
          label="Monthly avg"
          value={formatMoney(result.monthlyHouseholdCost, c)}
        />
        <Metric
          label="Annual avg"
          value={formatMoney(result.annualHouseholdCost, c)}
        />
      </div>

      <div className="rounded-xl border border-border bg-white px-3 py-3 sm:px-4">
        <p className="text-sm font-semibold text-accent">
          Water consumption over time
        </p>
        <ul className="mt-3 space-y-2" aria-label="Water over time">
          <BarRow
            label="Weekly"
            value={result.weeklyWaterLiters}
            max={waterMax}
            display={formatLiters(result.weeklyWaterLiters)}
          />
          <BarRow
            label="Monthly avg"
            value={result.monthlyWaterLiters}
            max={waterMax}
            display={formatLiters(result.monthlyWaterLiters)}
          />
          <BarRow
            label="Annual"
            value={result.annualWaterLiters}
            max={waterMax}
            display={formatLiters(result.annualWaterLiters)}
          />
        </ul>
      </div>

      <div className="rounded-xl border border-border bg-white px-3 py-3 sm:px-4">
        <p className="text-sm font-semibold text-accent">
          Cost breakdown per shower
        </p>
        <ul className="mt-3 space-y-2" aria-label="Cost breakdown">
          <BarRow
            label="Water supply"
            value={result.waterSupplyCostPerShower}
            max={costMax}
            display={formatMoney(result.waterSupplyCostPerShower, c)}
          />
          <BarRow
            label="Wastewater"
            value={result.wastewaterCostPerShower}
            max={costMax}
            display={formatMoney(result.wastewaterCostPerShower, c)}
          />
          <BarRow
            label="Heating energy"
            value={result.energyCostPerShower}
            max={costMax}
            display={formatMoney(result.energyCostPerShower, c)}
          />
        </ul>
      </div>

      <div className="rounded-xl border border-border bg-white px-3 py-3 sm:px-4">
        <p className="text-sm font-semibold text-accent">
          Duration comparison (current flow)
        </p>
        <ul className="mt-3 space-y-2" aria-label="Duration comparison">
          {result.durationTable.map((row) => (
            <BarRow
              key={row.minutes}
              label={`${row.minutes} min`}
              value={row.waterLiters}
              max={durMax}
              display={`${formatLiters(row.waterLiters)} · ${formatMoney(row.cost, c)}`}
            />
          ))}
        </ul>
      </div>

      {result.waterSavedPerShowerLiters != null ? (
        <div className="rounded-xl border border-border bg-white px-3 py-3 text-sm text-accent sm:px-4">
          <p className="font-semibold">
            {result.alternativeUsesMore
              ? 'Alternative uses more water'
              : 'Water-saving comparison'}
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-muted-foreground">
            <li>
              Per shower:{' '}
              {formatLiters(Math.abs(result.waterSavedPerShowerLiters))}
              {result.percentWaterReduction != null
                ? ` (${result.percentWaterReduction.toFixed(1)}%)`
                : ''}
            </li>
            <li>
              Daily household:{' '}
              {formatLiters(Math.abs(result.waterSavedDailyLiters ?? 0))}
            </li>
            <li>
              Annual:{' '}
              {formatLiters(Math.abs(result.waterSavedAnnualLiters ?? 0))} ·{' '}
              {formatMoney(Math.abs(result.costSavedAnnual ?? 0), c)}
            </li>
          </ul>
        </div>
      ) : null}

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
