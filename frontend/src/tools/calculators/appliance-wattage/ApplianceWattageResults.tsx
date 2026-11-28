'use client';

import { useState } from 'react';
import {
  formatEnergy,
  formatMoney,
  fmt,
} from './calculation';
import type { ApplianceWattageResult } from './types';

interface ApplianceWattageResultsProps {
  result: ApplianceWattageResult | null;
}

export function ApplianceWattageResults({
  result,
}: ApplianceWattageResultsProps) {
  const [showSteps, setShowSteps] = useState(false);

  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Add appliance wattage and usage to estimate energy and cost.
      </div>
    );
  }

  const c = result.currency;
  const totalCostShare = Math.max(result.monthlyEnergyCost, 1e-9);

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-border bg-muted/15 px-4 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Estimated monthly electricity consumption
        </p>
        <p className="mt-1 text-2xl font-semibold text-accent">
          {formatEnergy(result.monthlyKWh, 1)}
        </p>
        <p className="mt-1 text-sm text-accent">
          Energy cost {formatMoney(result.monthlyEnergyCost, c)}
          {result.fixedMonthlyCharges > 0
            ? ` · bill est. ${formatMoney(result.monthlyTotalCost, c)} incl. fixed`
            : ''}
        </p>
      </div>

      <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
        <div>
          <dt className="text-xs text-muted-foreground">
            Total running power (if simultaneous)
          </dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {fmt(result.totalRunningWatts, 0)} W (
            {fmt(result.totalRunningWatts / 1000, 3)} kW)
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">
            Avg calendar-day energy
          </dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {formatEnergy(result.averageDailyKWh)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Annual energy (×12)</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {formatEnergy(result.annualKWh, 0)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Daily energy cost</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {formatMoney(result.dailyEnergyCost, c)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Annual energy cost</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {formatMoney(result.annualEnergyCost, c)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Active appliances</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {result.activeCount}
          </dd>
        </div>
        {result.highestConsumerName ? (
          <div className="sm:col-span-2">
            <dt className="text-xs text-muted-foreground">
              Highest monthly energy
            </dt>
            <dd className="text-sm font-medium text-accent">
              {result.highestConsumerName}
            </dd>
          </div>
        ) : null}
      </dl>

      {/* Cost share bars (accessible alternative to pie) */}
      <div className="rounded-xl border border-border bg-white px-4 py-3">
        <p className="text-xs font-medium text-accent">
          Variable cost share by appliance
        </p>
        <ul className="mt-2 space-y-2">
          {result.applianceResults.map((a) => {
            const pct = (a.monthlyCost / totalCostShare) * 100;
            return (
              <li key={a.applianceId}>
                <div className="flex justify-between text-xs text-accent">
                  <span>{a.name}</span>
                  <span className="tabular-nums">
                    {fmt(pct, 0)}% · {formatMoney(a.monthlyCost, c)}
                  </span>
                </div>
                <div className="mt-1 h-2 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full bg-accent"
                    style={{ width: `${Math.min(100, pct)}%` }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[520px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-border bg-muted/30 text-accent">
              <th className="px-3 py-2">Appliance</th>
              <th className="px-3 py-2">Power</th>
              <th className="px-3 py-2">Daily</th>
              <th className="px-3 py-2">Monthly</th>
              <th className="px-3 py-2">Cost</th>
            </tr>
          </thead>
          <tbody>
            {result.applianceResults.map((a) => (
              <tr
                key={a.applianceId}
                className={`border-b border-border/50 ${
                  a.applianceId === result.highestConsumerId
                    ? 'bg-primary/5 font-semibold'
                    : ''
                }`}
              >
                <td className="px-3 py-1.5">{a.name}</td>
                <td className="px-3 py-1.5 tabular-nums">
                  {fmt(a.runningWatts, 0)} W
                </td>
                <td className="px-3 py-1.5 tabular-nums">
                  {fmt(a.dailyKWh, 2)} kWh
                </td>
                <td className="px-3 py-1.5 tabular-nums">
                  {fmt(a.monthlyKWh, 1)} kWh
                </td>
                <td className="px-3 py-1.5 tabular-nums">
                  {formatMoney(a.monthlyCost, c)}
                </td>
              </tr>
            ))}
            <tr className="bg-muted/20 font-semibold text-accent">
              <td className="px-3 py-1.5">Total</td>
              <td className="px-3 py-1.5 tabular-nums">
                {fmt(result.totalRunningWatts, 0)} W
              </td>
              <td className="px-3 py-1.5 tabular-nums">
                {fmt(
                  result.applianceResults.reduce((s, a) => s + a.dailyKWh, 0),
                  2,
                )}{' '}
                kWh*
              </td>
              <td className="px-3 py-1.5 tabular-nums">
                {fmt(result.monthlyKWh, 1)} kWh
              </td>
              <td className="px-3 py-1.5 tabular-nums">
                {formatMoney(result.monthlyEnergyCost, c)}
              </td>
            </tr>
          </tbody>
        </table>
        <p className="px-3 py-2 text-[11px] text-muted-foreground">
          *Sum of each appliance’s active-day energy — not the same as average
          calendar-day energy when usage days differ (
          {formatEnergy(result.averageDailyKWh)} / billing day).
        </p>
      </div>

      {result.warnings.length > 0 ? (
        <ul className="space-y-1 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
          {result.warnings.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
      ) : null}

      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.explanation}
      </p>

      <button
        type="button"
        className="text-xs font-medium text-primary underline-offset-2 hover:underline"
        onClick={() => setShowSteps((s) => !s)}
        aria-expanded={showSteps}
      >
        {showSteps ? 'Hide' : 'Show'} formulas
      </button>
      {showSteps ? (
        <ul className="list-disc space-y-1 pl-5 font-mono text-xs text-accent">
          {result.formulaSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
