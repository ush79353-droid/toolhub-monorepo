'use client';

import { formatMoney } from './calculation';
import type { BathVsShowerResult } from './types';

interface Props {
  result: BathVsShowerResult | null;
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
  unit,
}: {
  label: string;
  value: number;
  max: number;
  unit: string;
}) {
  const pct = max > 0 ? Math.min(100, (value / max) * 100) : 0;
  return (
    <li>
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>{label}</span>
        <span>
          {value} {unit}
        </span>
      </div>
      <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-primary/80"
          style={{ width: `${pct}%` }}
        />
      </div>
    </li>
  );
}

export function BathVsShowerResults({ result }: Props) {
  if (!result) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground">
        Enter shower and bath preferences to compare water, energy, and cost.
      </div>
    );
  }

  const c = result.currency;
  const waterMax = Math.max(
    result.showerPerUse.waterLiters,
    result.bathPerUse.waterLiters,
    1
  );
  const energyMax = Math.max(
    result.showerPerUse.purchasedEnergyKwh,
    result.bathPerUse.purchasedEnergyKwh,
    0.01
  );
  const costMax = Math.max(
    result.showerPerUse.totalCost,
    result.bathPerUse.totalCost,
    0.01
  );

  const waterMsg =
    result.waterWinner === 'tie'
      ? 'Water use is about the same per event.'
      : result.waterWinner === 'shower'
        ? 'Shower uses less water per event.'
        : 'Bath uses less water per event.';
  const costMsg =
    result.costWinner === 'tie'
      ? 'Estimated costs are about the same per event.'
      : result.costWinner === 'shower'
        ? 'Shower costs less per event under these assumptions.'
        : 'Bath costs less per event under these assumptions.';

  return (
    <div className="space-y-4" aria-live="polite">
      <div className="rounded-xl border border-border bg-accent px-4 py-4 text-white sm:px-5">
        <p className="text-xs font-medium uppercase tracking-wide text-white/80">
          Bath vs shower comparison
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums sm:text-3xl">
          {result.waterDiffPerUseL >= 0
            ? `${result.waterDiffPerUseL} L less per shower`
            : `${Math.abs(result.waterDiffPerUseL)} L less per bath`}
        </p>
        <p className="mt-1 text-sm text-white/85">
          {waterMsg} {costMsg}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Metric
          label="Shower water"
          value={`${result.showerPerUse.waterLiters} L`}
        />
        <Metric
          label="Bath water"
          value={`${result.bathPerUse.waterLiters} L`}
        />
        <Metric
          label="Shower cost / use"
          value={formatMoney(result.showerPerUse.totalCost, c)}
        />
        <Metric
          label="Bath cost / use"
          value={formatMoney(result.bathPerUse.totalCost, c)}
        />
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Metric
          label="Shower heat (purchased)"
          value={`${result.showerPerUse.purchasedEnergyKwh} kWh`}
        />
        <Metric
          label="Bath heat (purchased)"
          value={`${result.bathPerUse.purchasedEnergyKwh} kWh`}
        />
        <Metric
          label="Savings / event"
          value={formatMoney(result.costDiffPerUse, c)}
        />
        <Metric
          label="Substitution savings"
          value={formatMoney(result.substitutionSavings, c)}
        />
      </div>

      <div className="rounded-xl border border-border bg-white px-3 py-3 sm:px-4">
        <p className="text-sm font-semibold text-accent">
          Habit totals ({result.periodLabel})
        </p>
        <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
          <li>
            Shower: {result.periodEventsShower} events ·{' '}
            {result.showerPeriod.waterLiters} L ·{' '}
            {formatMoney(result.showerPeriod.totalCost, c)}
          </li>
          <li>
            Bath: {result.periodEventsBath} events ·{' '}
            {result.bathPeriod.waterLiters} L ·{' '}
            {formatMoney(result.bathPeriod.totalCost, c)}
          </li>
          <li>
            Equal-frequency substitution ({result.substitutionEvents} bath→shower
            events): {result.substitutionWaterSavedL} L water ·{' '}
            {result.substitutionEnergySavedKwh} kWh ·{' '}
            {formatMoney(result.substitutionSavings, c)}
          </li>
        </ul>
        <p className="mt-2 text-xs text-muted-foreground">
          Habit totals ≠ per-event efficiency when frequencies differ.
        </p>
      </div>

      {(result.showerPerUse.emissionsKg != null ||
        result.bathPerUse.emissionsKg != null) && (
        <div className="rounded-xl border border-border bg-white px-3 py-3 sm:px-4">
          <p className="text-sm font-semibold text-accent">
            Heating emissions (illustrative)
          </p>
          <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
            <li>
              Shower / use:{' '}
              {result.showerPerUse.emissionsKg ?? '—'} kg CO₂e
            </li>
            <li>
              Bath / use: {result.bathPerUse.emissionsKg ?? '—'} kg CO₂e
            </li>
          </ul>
        </div>
      )}

      <div
        className="rounded-xl border border-border bg-white px-3 py-3 sm:px-4"
        role="img"
        aria-label="Water consumption comparison chart"
      >
        <p className="text-sm font-semibold text-accent">
          Water per use (liters)
        </p>
        <ul className="mt-3 space-y-2">
          <BarRow
            label="Shower"
            value={result.showerPerUse.waterLiters}
            max={waterMax}
            unit="L"
          />
          <BarRow
            label="Bath"
            value={result.bathPerUse.waterLiters}
            max={waterMax}
            unit="L"
          />
        </ul>
      </div>

      <div
        className="rounded-xl border border-border bg-white px-3 py-3 sm:px-4"
        role="img"
        aria-label="Purchased heating energy comparison chart"
      >
        <p className="text-sm font-semibold text-accent">
          Purchased heating energy (kWh)
        </p>
        <ul className="mt-3 space-y-2">
          <BarRow
            label="Shower"
            value={result.showerPerUse.purchasedEnergyKwh}
            max={energyMax}
            unit="kWh"
          />
          <BarRow
            label="Bath"
            value={result.bathPerUse.purchasedEnergyKwh}
            max={energyMax}
            unit="kWh"
          />
        </ul>
      </div>

      <div
        className="rounded-xl border border-border bg-white px-3 py-3 sm:px-4"
        role="img"
        aria-label="Cost comparison chart"
      >
        <p className="text-sm font-semibold text-accent">Total cost per use</p>
        <ul className="mt-3 space-y-2">
          <BarRow
            label="Shower"
            value={result.showerPerUse.totalCost}
            max={costMax}
            unit={c}
          />
          <BarRow
            label="Bath"
            value={result.bathPerUse.totalCost}
            max={costMax}
            unit={c}
          />
        </ul>
        <p className="mt-2 text-xs text-muted-foreground">
          Water {formatMoney(result.showerPerUse.waterCost, c)} + heat{' '}
          {formatMoney(result.showerPerUse.heatingCost, c)} (shower) · water{' '}
          {formatMoney(result.bathPerUse.waterCost, c)} + heat{' '}
          {formatMoney(result.bathPerUse.heatingCost, c)} (bath)
        </p>
      </div>

      <div className="rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4">
        <p className="text-sm font-semibold text-accent">Recommendations</p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          {result.recommendations.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>

      <p className="text-xs text-muted-foreground">{result.modelNote}</p>
      <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
    </div>
  );
}
