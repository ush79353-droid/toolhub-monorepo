'use client';

import { useState } from 'react';
import { fmt, formatMoney } from './calculation';
import type { ChartPoint, ElectricityCostResult } from './types';

interface ElectricityCostResultsProps {
  result: ElectricityCostResult | null;
}

function BarChart({
  title,
  points,
  format,
}: {
  title: string;
  points: ChartPoint[];
  format: (v: number) => string;
}) {
  const max = Math.max(...points.map((p) => Math.abs(p.value)), 1e-9);
  return (
    <div className="rounded-xl border border-border bg-white px-3 py-3">
      <p className="text-xs font-semibold text-accent">{title}</p>
      <ul className="mt-2 space-y-1.5">
        {points.map((p) => (
          <li key={p.label} className="grid grid-cols-[4.5rem_1fr_auto] items-center gap-2 text-xs">
            <span className="text-muted-foreground">{p.label}</span>
            <div className="h-2 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-accent"
                style={{ width: `${Math.min(100, (Math.abs(p.value) / max) * 100)}%` }}
              />
            </div>
            <span className="tabular-nums text-accent">{format(p.value)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ElectricityCostResults({ result }: ElectricityCostResultsProps) {
  const [showSteps, setShowSteps] = useState(false);

  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Enter power, usage, and rate (or reverse inputs) to estimate energy and
        electricity cost.
      </div>
    );
  }

  const money = (v: number) => formatMoney(v, result.currency);

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-border bg-muted/15 px-4 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Estimated electricity cost
        </p>
        <p className="mt-1 text-2xl font-semibold text-accent">
          {money(result.totalBill)}
        </p>
        <p className="mt-1 text-sm text-accent">
          Energy {fmt(result.energyKWh, 4)} kWh · charge {money(result.energyCost)}
        </p>
      </div>

      <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
        <div>
          <dt className="text-xs text-muted-foreground">Power</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {fmt(result.powerWatts, 2)} W
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Usage</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {fmt(result.usageHours, 4)} h
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Rate (effective)</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {money(result.ratePerKWh)}/kWh
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Hourly</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {money(result.hourlyCost)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Daily</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {money(result.dailyCost)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Weekly</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {money(result.weeklyCost)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Monthly</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {money(result.monthlyCost)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Annual</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {money(result.annualCost)}
          </dd>
        </div>
      </dl>

      {(result.fixedCharge > 0 ||
        result.taxAmount > 0 ||
        result.fuelAdjustment > 0 ||
        result.surcharge > 0 ||
        result.discount > 0) && (
        <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
          <div>
            <dt className="text-xs text-muted-foreground">Fixed charge</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {money(result.fixedCharge)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Fuel adjustment</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {money(result.fuelAdjustment)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Surcharge</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {money(result.surcharge)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Discount</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              −{money(result.discount)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Tax</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {money(result.taxAmount)}
            </dd>
          </div>
        </dl>
      )}

      {result.tierBreakdown.length > 0 ? (
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-xs sm:text-sm">
            <caption className="border-b border-border bg-muted/20 px-3 py-2 text-left text-xs text-muted-foreground">
              Tariff breakdown
            </caption>
            <thead className="bg-muted/30 text-accent">
              <tr>
                <th className="px-3 py-2 font-semibold">Band</th>
                <th className="px-3 py-2 font-semibold">kWh</th>
                <th className="px-3 py-2 font-semibold">Cost</th>
              </tr>
            </thead>
            <tbody>
              {result.tierBreakdown.map((row) => (
                <tr key={row.label} className="border-t border-border">
                  <td className="px-3 py-1.5">{row.label}</td>
                  <td className="px-3 py-1.5 tabular-nums">{fmt(row.kWh, 3)}</td>
                  <td className="px-3 py-1.5 tabular-nums">{money(row.cost)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

      {result.appliances.length > 0 ? (
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-xs sm:text-sm">
            <caption className="border-b border-border bg-muted/20 px-3 py-2 text-left text-xs text-muted-foreground">
              Appliance breakdown ({result.applianceCount})
            </caption>
            <thead className="bg-muted/30 text-accent">
              <tr>
                <th className="px-3 py-2 font-semibold">Appliance</th>
                <th className="px-3 py-2 font-semibold">Energy</th>
                <th className="px-3 py-2 font-semibold">Cost</th>
              </tr>
            </thead>
            <tbody>
              {result.appliances.map((a) => (
                <tr key={a.id} className="border-t border-border">
                  <td className="px-3 py-1.5">
                    {a.name} ×{a.quantity}
                  </td>
                  <td className="px-3 py-1.5 tabular-nums">
                    {fmt(a.energyKWh, 3)} kWh
                  </td>
                  <td className="px-3 py-1.5 tabular-nums">{money(a.cost)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

      <BarChart
        title="Projected energy (kWh)"
        points={result.energyChart}
        format={(v) => `${fmt(v, 2)} kWh`}
      />
      <BarChart
        title="Projected cost"
        points={result.costChart}
        format={money}
      />

      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.explanation}
      </p>

      {result.warnings.length > 0 ? (
        <ul className="space-y-1 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
          {result.warnings.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
      ) : null}

      <button
        type="button"
        className="text-xs font-medium text-primary underline"
        onClick={() => setShowSteps((s) => !s)}
      >
        {showSteps ? 'Hide' : 'Show'} calculation steps
      </button>
      {showSteps ? (
        <ol className="list-decimal space-y-1 pl-5 text-xs text-muted-foreground">
          {result.formulaSteps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      ) : null}
    </div>
  );
}
