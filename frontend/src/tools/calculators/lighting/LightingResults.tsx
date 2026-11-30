'use client';

import { useState } from 'react';
import { formatCurrencyValue } from '@/tools/shared/currency';
import { LightingLayoutDiagram } from './LightingLayoutDiagram';
import { convertAreaUnits, roundN } from './calculation';
import type { LightingResult } from './types';

interface Props {
  result: LightingResult | null;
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
          className="grid grid-cols-[5.5rem_1fr_auto] items-center gap-2 text-xs"
        >
          <span className="text-muted-foreground">{row.label}</span>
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

export function LightingResults({ result }: Props) {
  const [showSteps, setShowSteps] = useState(false);

  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Enter room size, target illumination, and bulb data to estimate lumens
        and fixtures.
      </div>
    );
  }

  const b = result.breakdown;
  const money = (v: number) => formatCurrencyValue(v, result.currency);

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-border bg-muted/15 px-4 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {result.mode === 'design'
            ? 'Recommended bulbs'
            : 'Estimated illumination'}
        </p>
        <p className="mt-1 text-2xl font-semibold text-accent">
          {result.mode === 'design'
            ? `${b.bulbsRequired} bulbs`
            : `${roundN(b.estimatedLux, 1)} lux`}
        </p>
        <p className="mt-1 text-sm text-accent">{result.explanation}</p>
      </div>

      <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
        <div>
          <dt className="text-xs text-muted-foreground">Room area</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {roundN(b.roomAreaM2, 3)} m² ·{' '}
            {roundN(convertAreaUnits(b.roomAreaM2, 'sqm', 'sqft'), 2)} ft²
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Target illumination</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {roundN(b.targetLux, 1)} lux ·{' '}
            {roundN(b.targetLux / 10.7639104167, 2)} fc
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">
            Required area lumens
          </dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {roundN(b.requiredAreaLumens, 0)} lm
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">
            Required lamp lumens
          </dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {roundN(b.requiredLampLumens, 0)} lm
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Lumens / bulb</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {roundN(b.lumensPerBulb, 0)} lm
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Installed lumens</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {roundN(b.installedLumens, 0)} lm
            {b.lumenSurplus !== 0
              ? ` (${b.lumenSurplus > 0 ? '+' : ''}${roundN(b.lumenSurplus, 0)})`
              : ''}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">
            Estimated average lux
          </dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {roundN(b.estimatedLux, 1)} lux · {roundN(b.estimatedFc, 2)} fc
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Total power</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {roundN(b.totalPowerWatts, 1)} W
          </dd>
        </div>
        {b.efficacyLmPerW != null ? (
          <div>
            <dt className="text-xs text-muted-foreground">Efficacy</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {b.efficacyLmPerW} lm/W
            </dd>
          </div>
        ) : null}
        <div>
          <dt className="text-xs text-muted-foreground">UF · MF</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {b.utilizationFactor} · {b.maintenanceFactor}
          </dd>
        </div>
      </dl>

      {b.dailyEnergyKwh > 0 || result.breakdown.dailyElectricityCost > 0 ? (
        <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
          <div>
            <dt className="text-xs text-muted-foreground">Daily energy</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {b.dailyEnergyKwh} kWh · {money(b.dailyElectricityCost)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Monthly</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {roundN(b.monthlyEnergyKwh, 3)} kWh ·{' '}
              {money(b.monthlyElectricityCost)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Annual</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {roundN(b.annualEnergyKwh, 2)} kWh ·{' '}
              {money(b.annualElectricityCost)}
            </dd>
          </div>
        </dl>
      ) : null}

      <div className="rounded-xl border border-border bg-white px-3 py-3">
        <p className="text-xs font-semibold text-accent">
          Required vs installed lumens
        </p>
        <BarList
          points={b.chartLumens}
          format={(v) => `${roundN(v, 0)} lm`}
        />
      </div>

      <div className="rounded-xl border border-border bg-white px-3 py-3">
        <p className="text-xs font-semibold text-accent">
          Illustrative bulb efficacy
        </p>
        <BarList
          points={b.chartEfficacy}
          format={(v) => `${v} lm/W`}
        />
      </div>

      {b.dailyElectricityCost > 0 ? (
        <div className="rounded-xl border border-border bg-white px-3 py-3">
          <p className="text-xs font-semibold text-accent">
            Electricity cost (selected config)
          </p>
          <BarList
            points={[
              { label: 'Daily', value: b.dailyElectricityCost },
              { label: 'Monthly', value: b.monthlyElectricityCost },
              { label: 'Annual', value: b.annualElectricityCost },
            ]}
            format={money}
          />
        </div>
      ) : null}

      <div className="rounded-xl border border-border bg-white px-3 py-3">
        <p className="mb-2 text-xs font-semibold text-accent">
          Layout estimator
        </p>
        {b.grid ? (
          <p className="mb-2 text-xs text-muted-foreground">
            Suggested {b.grid.cols} columns × {b.grid.rows} rows · spacing ~
            {roundN(b.grid.spacingXCm / 100, 2)} m ×{' '}
            {roundN(b.grid.spacingYCm / 100, 2)} m · wall offset ~
            {roundN(b.grid.marginXCm / 100, 2)} m /{' '}
            {roundN(b.grid.marginYCm / 100, 2)} m
          </p>
        ) : null}
        <LightingLayoutDiagram grid={b.grid} />
      </div>

      {result.warnings.length > 0 ? (
        <ul className="space-y-1 rounded-xl border border-amber-200 bg-amber-50/60 px-4 py-3 text-xs text-amber-900">
          {result.warnings.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
      ) : null}

      <button
        type="button"
        className="text-xs font-medium text-primary underline"
        onClick={() => setShowSteps((v) => !v)}
      >
        {showSteps ? 'Hide' : 'Show'} formula steps
      </button>
      {showSteps ? (
        <ol className="list-decimal space-y-1 rounded-xl border border-border bg-white px-4 py-3 pl-8 text-xs text-accent">
          {result.formulaSteps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      ) : null}
    </div>
  );
}
