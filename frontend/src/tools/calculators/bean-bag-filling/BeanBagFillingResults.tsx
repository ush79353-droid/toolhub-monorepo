'use client';

import { useState } from 'react';
import { BeanBagFillingDiagram } from './BeanBagFillingDiagram';
import {
  MATERIAL_LABELS,
  SHAPE_LABELS,
  type BeanBagFillingResult,
} from './types';
import { formatMass, formatMoney, fmt } from './calculation';

interface BeanBagFillingResultsProps {
  result: BeanBagFillingResult | null;
}

export function BeanBagFillingResults({ result }: BeanBagFillingResultsProps) {
  const [showSteps, setShowSteps] = useState(false);

  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Enter bean bag dimensions and density to estimate filling.
      </div>
    );
  }

  const primaryKg = result.requiredFillMassKg;
  const primaryLabel =
    result.mode === 'refill' ? 'Additional filling required' : 'Filling required';

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-border bg-muted/15 px-4 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {primaryLabel}
        </p>
        <p className="mt-1 text-2xl font-semibold text-accent">
          {formatMass(primaryKg, result.packageMassUnit === 'kg' ? 'kg' : result.packageMassUnit)}
        </p>
        <p className="mt-1 text-sm text-accent">
          Buy {result.purchasePackageCount} package
          {result.purchasePackageCount === 1 ? '' : 's'} (exact{' '}
          {fmt(result.exactPackageCount, 2)})
        </p>
      </div>

      <BeanBagFillingDiagram result={result} />

      <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
        <div>
          <dt className="text-xs text-muted-foreground">Geometric volume</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {fmt(result.geometricVolumeLiters, 1)} L (
            {fmt(result.geometricVolumeM3, 4)} m³)
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Volume (cm³)</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {fmt(result.geometricVolumeCm3, 0)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Shape / material</dt>
          <dd className="text-sm font-medium text-accent">
            {SHAPE_LABELS[result.shape]} ·{' '}
            {MATERIAL_LABELS[result.fillingMaterial]}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Target fill</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {fmt(result.targetFillPercent, 0)}%
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Density</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {fmt(result.densityKgPerM3, 1)} kg/m³
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Package weight</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {formatMass(result.packageWeightKg, result.packageMassUnit)}
          </dd>
        </div>
        {result.refillVolumeM3 != null ? (
          <div>
            <dt className="text-xs text-muted-foreground">Refill volume</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {fmt(result.refillVolumeM3 * 1000, 1)} L
            </dd>
          </div>
        ) : null}
        {result.estimatedCost != null ? (
          <div>
            <dt className="text-xs text-muted-foreground">Estimated cost</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {formatMoney(result.estimatedCost, result.currency)}
            </dd>
          </div>
        ) : null}
      </dl>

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
