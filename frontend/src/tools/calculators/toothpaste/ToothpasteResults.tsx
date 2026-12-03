'use client';

import { formatCurrencyValue } from '@/tools/shared/currency';
import { formatDays, formatMl } from './calculation';
import type { ToothpasteResult } from './types';

interface Props {
  result: ToothpasteResult | null;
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

function Bar({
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
    <div>
      <div className="mb-1 flex items-center justify-between gap-2 text-xs text-accent">
        <span>{label}</span>
        <span className="tabular-nums text-muted-foreground">{display}</span>
      </div>
      <div
        className="h-2 overflow-hidden rounded-full bg-muted"
        role="img"
        aria-label={`${label}: ${display}`}
      >
        <div
          className="h-full rounded-full bg-primary"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export function ToothpasteResults({ result }: Props) {
  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/20 px-4 py-6 text-sm text-muted-foreground"
        role="status"
      >
        Enter capacity, wastage, portion, and brushing habits to see estimates.
      </div>
    );
  }

  const chartMax = Math.max(
    result.dailyConsumptionMl,
    result.monthlyConsumptionMl / 30,
    0.01
  );

  return (
    <div className="space-y-4" aria-live="polite">
      <div className="rounded-2xl border border-border bg-muted/20 p-4">
        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          Estimated tube durability
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
          {result.tubeDurabilityDays != null
            ? `${formatDays(result.tubeDurabilityDays)} days`
            : 'Unavailable'}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Usable {formatMl(result.usableCapacityMl)} mL · daily household{' '}
          {formatMl(result.dailyConsumptionMl)} mL
          {result.depletionDate
            ? ` · depletion ≈ ${result.depletionDate}`
            : ''}
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Metric
          label="Usable capacity"
          value={`${formatMl(result.usableCapacityMl)} mL`}
          hint={`Wasted ${formatMl(result.wastedCapacityMl)} mL`}
        />
        <Metric
          label="Per brushing"
          value={`${formatMl(result.toothpastePerBrushingMl)} mL`}
        />
        <Metric
          label="Daily household"
          value={`${formatMl(result.dailyConsumptionMl)} mL`}
        />
        <Metric
          label="Monthly (30d)"
          value={`${formatMl(result.monthlyConsumptionMl)} mL`}
        />
        <Metric
          label="Annual"
          value={`${formatMl(result.yearlyConsumptionMl)} mL`}
        />
        <Metric
          label="Tubes for period"
          value={
            result.tubesRequiredPeriod != null
              ? String(result.tubesRequiredPeriod)
              : '—'
          }
          hint={`${formatMl(result.periodConsumptionMl)} mL over ${formatDays(result.periodDays)} days`}
        />
        <Metric
          label="Monthly tubes"
          value={
            result.monthlyTubesRequired != null
              ? String(result.monthlyTubesRequired)
              : '—'
          }
        />
        <Metric
          label="Annual tubes"
          value={
            result.yearlyTubesRequired != null
              ? String(result.yearlyTubesRequired)
              : '—'
          }
        />
      </div>

      <div className="space-y-3 rounded-xl border border-border bg-white p-3">
        <p className="text-sm font-semibold text-accent">Consumption snapshot</p>
        <Bar
          label="Daily"
          value={result.dailyConsumptionMl}
          max={chartMax * 1.2}
          display={`${formatMl(result.dailyConsumptionMl)} mL`}
        />
        <Bar
          label="Monthly avg / day"
          value={result.monthlyConsumptionMl / 30}
          max={chartMax * 1.2}
          display={`${formatMl(result.monthlyConsumptionMl)} mL / mo`}
        />
      </div>

      {result.costPerBrushing != null ? (
        <div className="grid gap-3 sm:grid-cols-2">
          <Metric
            label="Cost per brushing"
            value={formatCurrencyValue(
              result.costPerBrushing,
              result.currency
            )}
          />
          <Metric
            label="Household / day"
            value={formatCurrencyValue(
              result.costPerHouseholdPerDay ?? 0,
              result.currency
            )}
          />
          <Metric
            label="Monthly consumption cost"
            value={formatCurrencyValue(
              result.monthlyConsumptionCost ?? 0,
              result.currency
            )}
            hint="Prorated usable volume"
          />
          <Metric
            label="Monthly purchase (tubes)"
            value={formatCurrencyValue(
              result.monthlyPurchaseCost ?? 0,
              result.currency
            )}
            hint="Whole tubes"
          />
          <Metric
            label="Annual consumption cost"
            value={formatCurrencyValue(
              result.yearlyConsumptionCost ?? 0,
              result.currency
            )}
          />
          <Metric
            label="Annual purchase (tubes)"
            value={formatCurrencyValue(
              result.yearlyPurchaseCost ?? 0,
              result.currency
            )}
          />
          {result.costPerUsableMl != null ? (
            <Metric
              label="Price / usable mL"
              value={formatCurrencyValue(
                result.costPerUsableMl,
                result.currency
              )}
            />
          ) : null}
          {result.wastageCostShare != null ? (
            <Metric
              label="Nominal wastage value"
              value={formatCurrencyValue(
                result.wastageCostShare,
                result.currency
              )}
              hint="Capacity × price/mL share"
            />
          ) : null}
        </div>
      ) : null}

      {result.compare ? (
        <div className="space-y-2 rounded-xl border border-border bg-white p-3">
          <p className="text-sm font-semibold text-accent">Product comparison</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {result.compare.map((row) => (
              <div
                key={row.label}
                className="rounded-lg border border-border px-3 py-2 text-sm"
              >
                <p className="font-medium text-accent">{row.label}</p>
                <p className="text-xs text-muted-foreground">
                  Usable {formatMl(row.usableMl)} mL ·{' '}
                  {formatDays(row.durabilityDays)} days
                </p>
                <p className="tabular-nums">
                  {formatCurrencyValue(row.pricePerUsableMl, result.currency)} /
                  usable mL
                </p>
                <p className="text-xs text-muted-foreground">
                  Annual purchase{' '}
                  {formatCurrencyValue(row.yearlyPurchaseCost, result.currency)}
                </p>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {result.savingsExtraUsableMl != null ? (
        <div className="grid gap-3 sm:grid-cols-2">
          <Metric
            label="Extra usable volume"
            value={`${formatMl(result.savingsExtraUsableMl)} mL`}
          />
          <Metric
            label="Durability gain"
            value={`${formatDays(result.savingsDurabilityGainDays ?? 0)} days`}
          />
          <Metric
            label="Fewer annual tubes"
            value={String(result.savingsAnnualTubesDelta ?? 0)}
          />
          <Metric
            label="Est. annual purchase savings"
            value={formatCurrencyValue(
              result.savingsAnnualPurchase ?? 0,
              result.currency
            )}
          />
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
