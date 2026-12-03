'use client';

import { formatMoney } from './calculation';
import type { CoronavirusMaskResult } from './types';

interface Props {
  result: CoronavirusMaskResult | null;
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

export function CoronavirusMaskResults({ result }: Props) {
  if (!result) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground">
        Enter mask type, schedule, and price to estimate quantities and costs.
      </div>
    );
  }

  const c = result.currency;
  const usageMax = Math.max(
    result.estimatedWeeklyUsage,
    result.estimatedMonthlyUsage,
    result.estimatedAnnualUsage,
    0.01
  );
  const costMax = Math.max(
    result.estimatedWeeklyCost,
    result.estimatedMonthlyCost,
    result.estimatedAnnualCost,
    0.01
  );

  return (
    <div className="space-y-4" aria-live="polite">
      <div className="rounded-xl border border-border bg-accent px-4 py-4 text-white sm:px-5">
        <p className="text-xs font-medium uppercase tracking-wide text-white/80">
          {result.usageModel === 'disposable'
            ? 'Disposable mask plan'
            : 'Reusable mask inventory'}
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums sm:text-3xl">
          {result.usageModel === 'disposable'
            ? `${result.totalMaskUsage} masks planned`
            : `${result.reusable?.inventoryNeeded ?? result.totalMaskUsage} masks in rotation`}
        </p>
        <p className="mt-1 text-sm text-white/85">
          Buy {result.additionalMasksToBuy} more · purchase{' '}
          {formatMoney(result.totalPurchaseCost, c)}
          {result.isEstimateFromWeekly
            ? ' · active days estimated from days/week'
            : ''}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Metric
          label="Masks / active day"
          value={String(result.masksPerActiveDay)}
        />
        <Metric
          label="Active usage days"
          value={result.activeUsageDays.toFixed(1)}
        />
        <Metric
          label="Already available"
          value={String(result.existingInventory)}
        />
        <Metric
          label="Consumption value"
          value={formatMoney(result.totalConsumptionValue, c)}
        />
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Metric
          label="Weekly usage"
          value={result.estimatedWeeklyUsage.toFixed(1)}
        />
        <Metric
          label="Monthly avg usage"
          value={result.estimatedMonthlyUsage.toFixed(1)}
        />
        <Metric
          label="Annual usage"
          value={result.estimatedAnnualUsage.toFixed(1)}
        />
        <Metric
          label="Annual spend (rate)"
          value={formatMoney(result.estimatedAnnualCost, c)}
        />
      </div>

      {result.perPersonUsage != null ? (
        <p className="text-sm text-muted-foreground">
          Household ({result.householdPeople} people): ≈{' '}
          {result.perPersonUsage.toFixed(1)} masks per person in the plan.
        </p>
      ) : null}

      {result.reusable ? (
        <div className="rounded-xl border border-border bg-white px-3 py-3 text-sm text-accent sm:px-4">
          <p className="font-semibold">Reusable rotation</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-muted-foreground">
            <li>Inventory needed: {result.reusable.inventoryNeeded}</li>
            <li>
              Initial purchase: {result.reusable.initialPurchaseMasks} ·{' '}
              {formatMoney(result.reusable.initialPurchaseCost, c)}
            </li>
            {result.reusable.filterCostInPeriod != null ? (
              <li>
                Filter cost in period:{' '}
                {formatMoney(result.reusable.filterCostInPeriod, c)}
              </li>
            ) : null}
            <li>{result.reusable.rotationNote}</li>
          </ul>
        </div>
      ) : null}

      {result.boxPlan ? (
        <div className="rounded-xl border border-border bg-white px-3 py-3 text-sm text-accent sm:px-4">
          <p className="font-semibold">Box purchase plan</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-muted-foreground">
            <li>Boxes to buy: {result.boxPlan.boxesToBuy}</li>
            <li>Masks from boxes (incl. on-hand): {result.boxPlan.masksFromBoxes}</li>
            <li>Surplus after covering buy gap: {result.boxPlan.surplusMasks}</li>
            <li>
              Box purchase cost: {formatMoney(result.boxPlan.boxPurchaseCost, c)}
            </li>
            {result.boxPlan.effectivePricePerMask != null ? (
              <li>
                Effective $/mask (new boxes):{' '}
                {formatMoney(result.boxPlan.effectivePricePerMask, c)}
              </li>
            ) : null}
          </ul>
        </div>
      ) : null}

      <div className="rounded-xl border border-border bg-white px-3 py-3 sm:px-4">
        <p className="text-sm font-semibold text-accent">Usage over schedule</p>
        <ul className="mt-3 space-y-2" aria-label="Mask usage chart">
          <BarRow
            label="Weekly"
            value={result.estimatedWeeklyUsage}
            max={usageMax}
            display={result.estimatedWeeklyUsage.toFixed(1)}
          />
          <BarRow
            label="Monthly avg"
            value={result.estimatedMonthlyUsage}
            max={usageMax}
            display={result.estimatedMonthlyUsage.toFixed(1)}
          />
          <BarRow
            label="Annual"
            value={result.estimatedAnnualUsage}
            max={usageMax}
            display={result.estimatedAnnualUsage.toFixed(1)}
          />
        </ul>
      </div>

      <div className="rounded-xl border border-border bg-white px-3 py-3 sm:px-4">
        <p className="text-sm font-semibold text-accent">
          Budget at unit price (usage rate)
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Rate-based spend from weekly schedule × price—not the same as the
          one-time purchase cost for the selected period.
        </p>
        <ul className="mt-3 space-y-2" aria-label="Mask budget chart">
          <BarRow
            label="Weekly"
            value={result.estimatedWeeklyCost}
            max={costMax}
            display={formatMoney(result.estimatedWeeklyCost, c)}
          />
          <BarRow
            label="Monthly avg"
            value={result.estimatedMonthlyCost}
            max={costMax}
            display={formatMoney(result.estimatedMonthlyCost, c)}
          />
          <BarRow
            label="Annual"
            value={result.estimatedAnnualCost}
            max={costMax}
            display={formatMoney(result.estimatedAnnualCost, c)}
          />
        </ul>
      </div>

      {result.disposableVsReusableNote ? (
        <p className="text-sm text-muted-foreground">
          {result.disposableVsReusableNote}
        </p>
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
