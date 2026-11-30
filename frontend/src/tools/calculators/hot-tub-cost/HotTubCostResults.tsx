'use client';

import { useState } from 'react';
import { fmt, formatMoney } from './calculation';
import type { HotTubResult } from './types';

interface Props {
  result: HotTubResult | null;
}

export function HotTubCostResults({ result }: Props) {
  const [showSteps, setShowSteps] = useState(false);

  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Enter power, electricity rate, and usage to estimate hot tub running
        costs.
      </div>
    );
  }

  const money = (v: number) => formatMoney(v, result.currency);
  const maxBar = Math.max(
    ...result.chartPoints.map((p) => Math.abs(p.value)),
    1e-9,
  );

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-border bg-muted/15 px-4 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {result.mode === 'basic'
            ? 'Estimated daily electricity cost'
            : 'Estimated monthly operating cost'}
        </p>
        <p className="mt-1 text-2xl font-semibold text-accent">
          {money(
            result.mode === 'basic'
              ? result.daily.cost
              : result.totalOperatingMonthly,
          )}
        </p>
        <p className="mt-1 text-sm text-accent">
          {result.mode === 'basic'
            ? `${fmt(result.daily.energyKWh, 2)} kWh/day · ${fmt(result.powerKW, 3)} kW`
            : `${fmt(result.totalEnergyMonthlyKWh, 1)} kWh/mo electricity`}
        </p>
      </div>

      <div className="rounded-xl border border-border bg-white px-3 py-3">
        <p className="text-xs font-semibold text-accent">
          {result.mode === 'basic' ? 'Cost by period' : 'Monthly energy by load'}
        </p>
        <ul className="mt-2 space-y-1.5">
          {result.chartPoints.map((row) => (
            <li
              key={row.label}
              className="grid grid-cols-[5rem_1fr_auto] items-center gap-2 text-xs"
            >
              <span className="text-muted-foreground">{row.label}</span>
              <div className="h-2 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-accent"
                  style={{
                    width: `${Math.min(100, (Math.abs(row.value) / maxBar) * 100)}%`,
                  }}
                />
              </div>
              <span className="tabular-nums text-accent">
                {result.mode === 'basic'
                  ? money(row.value)
                  : `${fmt(row.value, 1)} kWh`}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
        <div>
          <dt className="text-xs text-muted-foreground">Daily energy / cost</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {fmt(result.daily.energyKWh, 2)} kWh · {money(result.daily.cost)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Weekly</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {fmt(result.weekly.energyKWh, 2)} kWh · {money(result.weekly.cost)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Monthly (30-day)</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {fmt(result.monthly30.energyKWh, 2)} kWh ·{' '}
            {money(result.monthly30.cost)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">
            Monthly (avg-year month)
          </dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {fmt(result.monthlyAvg.energyKWh, 2)} kWh ·{' '}
            {money(result.monthlyAvg.cost)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Yearly (365-day)</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {fmt(result.yearly365.energyKWh, 2)} kWh ·{' '}
            {money(result.yearly365.cost)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Yearly (avg year)</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {fmt(result.yearlyAvg.energyKWh, 2)} kWh ·{' '}
            {money(result.yearlyAvg.cost)}
          </dd>
        </div>
      </dl>

      {result.mode === 'advanced' ? (
        <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
          <div>
            <dt className="text-xs text-muted-foreground">
              Electricity / month
            </dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {money(result.electricityCostMonthly)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">
              Additional expenses / month
            </dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {money(result.additionalMonthly)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">
              Total operating / year
            </dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {money(result.totalOperatingYearly)}
            </dd>
          </div>
        </dl>
      ) : null}

      {result.heating ? (
        <div className="rounded-xl border border-border bg-white px-4 py-3 text-sm">
          <p className="font-semibold text-accent">Water heat-up estimate</p>
          {result.heating.noHeatNeeded ? (
            <p className="mt-1 text-xs text-muted-foreground">
              Target is at or below initial temperature — no positive heating
              energy required.
            </p>
          ) : (
            <>
              <p className="mt-1 tabular-nums text-accent">
                ΔT {fmt(result.heating.deltaTC, 2)}°C · thermal{' '}
                {fmt(result.heating.thermalEnergyKWh, 2)} kWh · electric{' '}
                {fmt(result.heating.electricalEnergyKWh, 2)} kWh
              </p>
              {result.heating.heatingTimeHours != null ? (
                <p className="mt-1 text-xs text-muted-foreground">
                  Approx. heating time{' '}
                  {fmt(result.heating.heatingTimeHours, 2)} h · cost{' '}
                  {money(result.heating.heatingCost)} (idealized; excludes
                  ongoing heat loss)
                </p>
              ) : null}
            </>
          )}
        </div>
      ) : null}

      {result.savings ? (
        <div className="rounded-xl border border-border bg-white px-4 py-3 text-sm">
          <p className="font-semibold text-accent">Savings</p>
          <p className="mt-1 tabular-nums text-accent">
            {fmt(result.savings.energySavedKWh, 1)} kWh/mo ·{' '}
            {money(result.savings.monthlySavings)}/mo ·{' '}
            {money(result.savings.yearlySavings)}/yr (
            {fmt(result.savings.reductionPercent, 1)}%)
          </p>
        </div>
      ) : null}

      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.explanation}
      </p>

      <button
        type="button"
        className="text-xs font-medium text-primary underline"
        onClick={() => setShowSteps((s) => !s)}
      >
        {showSteps ? 'Hide' : 'Show'} calculation steps
      </button>
      {showSteps ? (
        <ol className="list-decimal space-y-1 rounded-xl border border-border bg-white px-4 py-3 pl-8 text-xs text-muted-foreground">
          {result.formulaSteps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      ) : null}

      {result.warnings.length > 0 ? (
        <ul className="space-y-1 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
          {result.warnings.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
