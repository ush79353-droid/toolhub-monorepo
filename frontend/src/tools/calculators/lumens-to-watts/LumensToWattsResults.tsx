'use client';

import { useState } from 'react';
import { formatCurrencyValue } from '@/tools/shared/currency';
import { convertLumensToKilolumens, roundN } from './calculation';
import type { LumensWattsResult } from './types';

interface Props {
  result: LumensWattsResult | null;
}

function BarList({
  points,
  format,
}: {
  points: { label: string; value: number }[];
  format: (v: number) => string;
}) {
  const max = Math.max(...points.map((p) => Math.abs(p.value)), 1e-9);
  return (
    <ul className="mt-2 space-y-1.5">
      {points.map((row) => (
        <li
          key={row.label}
          className="grid grid-cols-[7.5rem_1fr_auto] items-center gap-2 text-xs"
        >
          <span className="truncate text-muted-foreground">{row.label}</span>
          <div className="h-2 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-accent"
              style={{
                width: `${Math.min(100, (Math.abs(row.value) / max) * 100)}%`,
              }}
            />
          </div>
          <span className="tabular-nums text-accent">{format(row.value)}</span>
        </li>
      ))}
    </ul>
  );
}

export function LumensToWattsResults({ result }: Props) {
  const [showSteps, setShowSteps] = useState(false);

  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Enter lumens, watts, or efficacy to convert brightness and power.
      </div>
    );
  }

  const b = result.breakdown;
  const money = (v: number) => formatCurrencyValue(v, result.currency);
  const primaryLabel =
    result.mode === 'lumens-to-watts'
      ? 'Required electrical power'
      : result.mode === 'watts-to-lumens'
        ? 'Luminous flux'
        : 'Luminous efficacy';
  const primaryValue =
    result.mode === 'lumens-to-watts'
      ? `${roundN(b.watts, 2)} W`
      : result.mode === 'watts-to-lumens'
        ? `${roundN(b.lumens, 1)} lm`
        : `${roundN(b.efficacy, 2)} lm/W`;

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-border bg-muted/15 px-4 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {primaryLabel}
        </p>
        <p className="mt-1 text-2xl font-semibold text-accent">{primaryValue}</p>
        <p className="mt-1 text-sm text-accent">{result.explanation}</p>
      </div>

      <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-3">
        <div>
          <dt className="text-xs text-muted-foreground">Luminous flux</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {roundN(b.lumens, 2)} lm ·{' '}
            {roundN(convertLumensToKilolumens(b.lumens), 4)} klm
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Efficacy</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {roundN(b.efficacy, 2)} lm/W
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Electrical power</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {roundN(b.watts, 3)} W · {roundN(b.watts / 1000, 6)} kW
          </dd>
        </div>
      </dl>

      {b.totalPowerWatts > 0 ? (
        <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
          <div>
            <dt className="text-xs text-muted-foreground">Total load</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {roundN(b.totalPowerWatts, 2)} W · {b.totalPowerKw} kW
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Daily</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {b.dailyEnergyKwh} kWh · {money(b.dailyCost)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Period</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {roundN(b.monthlyEnergyKwh, 3)} kWh · {money(b.monthlyCost)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Annual</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {roundN(b.annualEnergyKwh, 2)} kWh · {money(b.annualCost)}
            </dd>
          </div>
        </dl>
      ) : null}

      {b.savings ? (
        <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
          <div>
            <dt className="text-xs text-muted-foreground">Baseline vs efficient</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {b.savings.oldWatts} W → {b.savings.newWatts} W
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Power saved</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {b.savings.powerSaved} W ({roundN(b.savings.savingsPercent, 1)}%)
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Daily savings</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {b.savings.dailyEnergySavedKwh} kWh ·{' '}
              {money(b.savings.dailyCostSaved)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Annual savings</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {roundN(b.savings.annualEnergySavedKwh, 2)} kWh ·{' '}
              {money(b.savings.annualCostSaved)}
            </dd>
          </div>
        </dl>
      ) : null}

      {b.comparison.length > 0 ? (
        <div className="overflow-x-auto rounded-xl border border-border bg-white px-3 py-3">
          <p className="text-xs font-semibold text-accent">
            Watts for {roundN(b.comparisonTargetLumens, 0)} lm (illustrative)
          </p>
          <table className="mt-2 w-full min-w-[18rem] text-left text-xs">
            <thead>
              <tr className="border-b border-border text-muted-foreground">
                <th className="py-1.5 pr-2 font-medium">Bulb</th>
                <th className="py-1.5 pr-2 font-medium">Efficacy</th>
                <th className="py-1.5 font-medium">Power</th>
              </tr>
            </thead>
            <tbody>
              {b.comparison.map((row) => (
                <tr key={row.bulbType} className="border-b border-border/60">
                  <td className="py-1.5 pr-2 text-accent">{row.label}</td>
                  <td className="py-1.5 pr-2 tabular-nums text-accent">
                    {row.efficacy} lm/W
                  </td>
                  <td className="py-1.5 tabular-nums text-accent">
                    {roundN(row.watts, 2)} W
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

      <div className="rounded-xl border border-border bg-white px-3 py-3">
        <p className="text-xs font-semibold text-accent">
          Bulb efficiency comparison
        </p>
        <BarList
          points={b.chartEfficacy}
          format={(v) => `${v} lm/W`}
        />
      </div>

      <div className="rounded-xl border border-border bg-white px-3 py-3">
        <p className="text-xs font-semibold text-accent">
          Watts for equal brightness
        </p>
        <BarList
          points={b.chartPower}
          format={(v) => `${roundN(v, 2)} W`}
        />
      </div>

      <div className="rounded-xl border border-border bg-white px-3 py-3">
        <p className="text-xs font-semibold text-accent">
          Daily energy at equal brightness
        </p>
        <BarList
          points={b.chartEnergy}
          format={(v) => `${roundN(v, 4)} kWh`}
        />
      </div>

      <div className="rounded-xl border border-border bg-white px-3 py-3">
        <p className="text-xs font-semibold text-accent">
          Annual electricity cost (illustrative)
        </p>
        <BarList
          points={b.chartAnnualCost}
          format={(v) => money(v)}
        />
      </div>

      {result.warnings.length > 0 ? (
        <ul className="space-y-1 text-xs text-muted-foreground">
          {result.warnings.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
      ) : null}

      <button
        type="button"
        className="text-xs font-semibold text-accent underline-offset-2 hover:underline"
        onClick={() => setShowSteps((s) => !s)}
      >
        {showSteps ? 'Hide' : 'Show'} formula steps
      </button>
      {showSteps ? (
        <ol className="list-decimal space-y-1 pl-5 text-xs text-muted-foreground">
          {result.formulaSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      ) : null}
    </div>
  );
}
