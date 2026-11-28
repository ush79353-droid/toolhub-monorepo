'use client';

import { useState } from 'react';
import { fmt } from './calculation';
import {
  AREA_UNIT_LABELS,
  BUILDING_TYPE_LABELS,
  ENERGY_UNIT_LABELS,
  EUI_UNIT_LABELS,
  type EuiResult,
} from './types';

interface EuiResultsProps {
  result: EuiResult | null;
}

export function EuiResults({ result }: EuiResultsProps) {
  const [showSteps, setShowSteps] = useState(true);

  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Enter annual energy and floor area (or reverse inputs) to calculate
        Energy Use Intensity.
      </div>
    );
  }

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-border bg-muted/15 px-4 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Energy Use Intensity
        </p>
        <p className="mt-1 text-2xl font-semibold text-accent">
          {fmt(result.displayEui, 4)} {EUI_UNIT_LABELS[result.displayEuiUnit]}
        </p>
        <p className="mt-1 text-sm text-accent">
          {BUILDING_TYPE_LABELS[result.buildingType]} context · site-energy style
          intensity
        </p>
      </div>

      <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
        <div>
          <dt className="text-xs text-muted-foreground">Annual energy</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {fmt(result.displayEnergy, 4)}{' '}
            {ENERGY_UNIT_LABELS[result.displayEnergyUnit]}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Floor area</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {fmt(result.displayArea, 4)}{' '}
            {AREA_UNIT_LABELS[result.displayAreaUnit]}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">EUI (kWh/m²/year)</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {fmt(result.euiKWhPerM2, 4)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">EUI (kBtu/ft²/year)</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {fmt(result.euiKBtuPerFt2, 4)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">EUI (MJ/m²/year)</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {fmt(result.euiMJPerM2, 4)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Per ft² (kWh)</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {fmt(result.euiKWhPerM2 * 0.09290304, 4)} kWh/ft²/year
          </dd>
        </div>
      </dl>

      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.explanation}
      </p>

      {result.comparison ? (
        <div className="rounded-xl border border-border bg-white px-4 py-3 text-sm">
          <p className="font-semibold text-accent">Building comparison</p>
          <p className="mt-1 tabular-nums text-accent">
            A: {fmt(result.comparison.euiA, 4)} · B:{' '}
            {fmt(result.comparison.euiB, 4)}{' '}
            {EUI_UNIT_LABELS[result.comparison.unit]}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Δ = {fmt(result.comparison.absoluteDiff, 4)} (
            {fmt(result.comparison.percentDiff, 2)}%)
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {result.comparison.interpretation}
          </p>
        </div>
      ) : null}

      {result.savings ? (
        <div className="rounded-xl border border-border bg-white px-4 py-3 text-sm">
          <p className="font-semibold text-accent">
            {result.savings.isSavings
              ? 'Target EUI savings estimate'
              : 'Target EUI consumption increase'}
          </p>
          <p className="mt-1 tabular-nums text-accent">
            Current {fmt(result.savings.currentEnergyKWh, 2)} kWh/year → target{' '}
            {fmt(result.savings.targetEnergyKWh, 2)} kWh/year
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Δ energy = {fmt(result.savings.deltaKWh, 2)} kWh/year (
            {fmt(result.savings.percentChange, 2)}%)
          </p>
        </div>
      ) : null}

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
