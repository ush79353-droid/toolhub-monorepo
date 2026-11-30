'use client';

import { useState } from 'react';
import { fmt, formatMoney } from './calculation';
import type { DryerComparisonResult } from './types';

interface Props {
  result: DryerComparisonResult | null;
}

export function GasVsElectricDryerResults({ result }: Props) {
  const [showSteps, setShowSteps] = useState(false);

  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Enter drying habits, dryer energy inputs, and utility prices to compare
        operating costs.
      </div>
    );
  }

  const money = (v: number) => formatMoney(v, result.currency);
  const maxAnnual = Math.max(result.electric.annualCost, result.gas.annualCost, 1e-9);
  const gasElecAnnual = result.gas.electricityCostPerLoad * result.cyclesPerYear;
  const gasFuelAnnual = result.gas.gasCostPerLoad * result.cyclesPerYear;

  const cheaperLabel =
    result.cheaperDryer === 'gas'
      ? 'Gas dryer has lower estimated annual operating costs.'
      : result.cheaperDryer === 'electric'
        ? 'Electric dryer has lower estimated annual operating costs.'
        : 'Estimated operating costs are approximately equal.';

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-border bg-muted/15 px-4 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Estimated annual operating cost difference
        </p>
        <p className="mt-1 text-2xl font-semibold text-accent">
          {money(Math.abs(result.annualCostDifference))}
        </p>
        <p className="mt-1 text-sm text-accent">{cheaperLabel}</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Electric − gas = {money(result.annualCostDifference)}/year
          {result.percentageDifference != null
            ? ` · relative vs electric baseline ${fmt(result.percentageDifference, 2)}%`
            : ''}
        </p>
      </div>

      <div className="rounded-xl border border-border bg-white px-3 py-3">
        <p className="text-xs font-semibold text-accent">
          Annual operating cost comparison
        </p>
        <ul className="mt-2 space-y-1.5">
          {[
            { label: 'Electric', value: result.electric.annualCost },
            { label: 'Gas total', value: result.gas.annualCost },
            { label: 'Gas fuel', value: gasFuelAnnual },
            { label: 'Gas elec.', value: gasElecAnnual },
          ].map((row) => (
            <li
              key={row.label}
              className="grid grid-cols-[4.5rem_1fr_auto] items-center gap-2 text-xs"
            >
              <span className="text-muted-foreground">{row.label}</span>
              <div className="h-2 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-accent"
                  style={{
                    width: `${Math.min(100, (Math.abs(row.value) / maxAnnual) * 100)}%`,
                  }}
                />
              </div>
              <span className="tabular-nums text-accent">{money(row.value)}</span>
            </li>
          ))}
        </ul>
        <table className="mt-3 w-full text-left text-xs">
          <caption className="sr-only">
            Annual operating cost comparison table
          </caption>
          <thead>
            <tr className="text-muted-foreground">
              <th scope="col" className="py-1 font-medium">
                Component
              </th>
              <th scope="col" className="py-1 font-medium">
                Annual cost
              </th>
            </tr>
          </thead>
          <tbody className="tabular-nums text-accent">
            <tr>
              <td className="py-0.5">Electric dryer</td>
              <td>{money(result.electric.annualCost)}</td>
            </tr>
            <tr>
              <td className="py-0.5">Gas dryer (total)</td>
              <td>{money(result.gas.annualCost)}</td>
            </tr>
            <tr>
              <td className="py-0.5">Gas dryer — fuel</td>
              <td>{money(gasFuelAnnual)}</td>
            </tr>
            <tr>
              <td className="py-0.5">Gas dryer — electricity</td>
              <td>{money(gasElecAnnual)}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
        <div>
          <dt className="text-xs text-muted-foreground">Loads / year</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {fmt(result.cyclesPerYear, 2)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Loads / month</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {fmt(result.cyclesPerMonth, 2)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Electric cost / load</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {money(result.electric.totalCostPerLoad)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Gas cost / load</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {money(result.gas.totalCostPerLoad)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Electric weekly</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {money(result.electric.weeklyCost)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Gas weekly</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {money(result.gas.weeklyCost)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Electric monthly</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {money(result.electric.monthlyCost)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Gas monthly</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {money(result.gas.monthlyCost)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Electric annual</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {money(result.electric.annualCost)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Gas annual</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {money(result.gas.annualCost)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">
            Electric kWh / load · / year
          </dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {fmt(result.electric.electricityPerLoadKWh, 4)} ·{' '}
            {fmt(result.electric.annualElectricityKWh, 2)} kWh
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">
            Gas dryer elec kWh / load · / year
          </dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {fmt(result.gas.electricityPerLoadKWh, 4)} ·{' '}
            {fmt(result.gas.annualElectricityKWh, 2)} kWh
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">
            Gas thermal / load · / year
          </dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {fmt(result.gas.gasEnergyPerLoadKWh, 4)} kWh ·{' '}
            {fmt(result.gas.annualGasKWh, 2)} kWh thermal
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Gas cost split / load</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            elec {money(result.gas.electricityCostPerLoad)} · gas{' '}
            {money(result.gas.gasCostPerLoad)}
          </dd>
        </div>
      </dl>

      {result.longTerm.length > 0 ? (
        <div className="rounded-xl border border-border bg-white px-4 py-3">
          <p className="text-sm font-semibold text-accent">
            Long-term operating cost (constant prices)
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Excludes inflation, maintenance, repairs, and usage changes — not a
            complete lifetime cost.
          </p>
          <table className="mt-2 w-full text-left text-xs">
            <thead>
              <tr className="text-muted-foreground">
                <th className="py-1 font-medium">Years</th>
                <th className="py-1 font-medium">Electric</th>
                <th className="py-1 font-medium">Gas</th>
              </tr>
            </thead>
            <tbody className="tabular-nums text-accent">
              {result.longTerm.map((row) => (
                <tr key={row.years}>
                  <td className="py-0.5">{row.years}</td>
                  <td>{money(row.electric)}</td>
                  <td>{money(row.gas)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

      {result.payback ? (
        <div className="rounded-xl border border-border bg-white px-4 py-3 text-sm">
          <p className="font-semibold text-accent">Purchase / payback</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Initial gas − electric = {money(result.payback.initialDelta)} ·
            annual operating savings (elec − gas) ={' '}
            {money(result.payback.annualSavings)}
          </p>
          {result.payback.paybackYears != null ? (
            <p className="mt-1 tabular-nums text-accent">
              Payback ≈ {fmt(result.payback.paybackYears, 2)} years
            </p>
          ) : null}
          <p className="mt-1 text-xs text-muted-foreground">
            {result.payback.message}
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
