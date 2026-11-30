'use client';

import { useState } from 'react';
import { formatMeasurement, fmt } from './calculation';
import {
  PLEAT_TYPE_LABELS,
  WAISTBAND_LABELS,
  type LengthUnit,
  type PleatedSkirtResult,
} from './types';

interface PleatedSkirtResultsProps {
  result: PleatedSkirtResult | null;
  displayUnit: LengthUnit;
  showAdvanced: boolean;
  onToggleAdvanced: () => void;
}

export function PleatedSkirtResults({
  result,
  displayUnit,
  showAdvanced,
  onToggleAdvanced,
}: PleatedSkirtResultsProps) {
  const [showSteps, setShowSteps] = useState(false);
  const u = displayUnit;

  if (!result) {
    return (
      <div className="rounded-xl border border-border bg-muted/20 p-4 text-sm text-muted-foreground">
        Enter waist, skirt length, pleat width, and waistband thickness to see
        cutting dimensions.
      </div>
    );
  }

  const m = (cm: number) => formatMeasurement(cm, u);

  return (
    <div
      className="space-y-3 rounded-xl border border-border bg-muted/20 p-4"
      aria-live="polite"
    >
      <h3 className="text-sm font-semibold text-accent">Cutting summary</h3>
      <p className="text-xs text-muted-foreground">{result.explanation}</p>

      <div className="rounded-lg border border-border bg-white px-4 py-3">
        <p className="text-xs text-muted-foreground">
          {PLEAT_TYPE_LABELS[result.pleatType]}
        </p>
        <p className="text-3xl font-bold tracking-tight text-accent tabular-nums">
          {result.numberOfPleats} pleats
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Visible width {m(result.adjustedPleatWidthCm)} · fold depth{' '}
          {m(result.foldDepthCm)}
        </p>
      </div>

      <dl className="grid grid-cols-2 gap-2 text-sm sm:grid-cols-3">
        <div className="rounded-lg border border-border bg-white px-3 py-2">
          <dt className="text-xs text-muted-foreground">Skirt fabric length</dt>
          <dd className="font-semibold text-accent tabular-nums">
            {m(result.skirtFabricLengthCm)}
          </dd>
        </div>
        <div className="rounded-lg border border-border bg-white px-3 py-2">
          <dt className="text-xs text-muted-foreground">Skirt fabric width</dt>
          <dd className="font-semibold text-accent tabular-nums">
            {m(result.skirtFabricWidthCm)}
          </dd>
        </div>
        <div className="rounded-lg border border-border bg-white px-3 py-2">
          <dt className="text-xs text-muted-foreground">Pleat take-up</dt>
          <dd className="font-semibold text-accent tabular-nums">
            {m(result.totalPleatTakeUpCm)}
          </dd>
        </div>
        <div className="rounded-lg border border-border bg-white px-3 py-2">
          <dt className="text-xs text-muted-foreground">
            WB length ({WAISTBAND_LABELS[result.waistbandConstruction]})
          </dt>
          <dd className="font-semibold text-accent tabular-nums">
            {m(result.waistbandFabricLengthCm)}
          </dd>
        </div>
        <div className="rounded-lg border border-border bg-white px-3 py-2">
          <dt className="text-xs text-muted-foreground">WB fabric width</dt>
          <dd className="font-semibold text-accent tabular-nums">
            {m(result.waistbandFabricWidthCm)}
          </dd>
        </div>
        <div className="rounded-lg border border-border bg-white px-3 py-2">
          <dt className="text-xs text-muted-foreground">Flat before seams</dt>
          <dd className="font-semibold text-accent tabular-nums">
            {m(result.flatPleatedWidthCm)}
          </dd>
        </div>
      </dl>

      {result.numberOfPanels != null ? (
        <div className="rounded-lg border border-border bg-white px-3 py-2 text-sm">
          <p className="text-xs text-muted-foreground">Panel estimate</p>
          <p className="font-semibold text-accent">
            {result.numberOfPanels} panel
            {result.numberOfPanels === 1 ? '' : 's'}
            {result.estimatedFabricPurchaseLengthCm != null
              ? ` · buy ~${m(result.estimatedFabricPurchaseLengthCm)} length`
              : ''}
          </p>
        </div>
      ) : null}

      {result.warnings.length > 0 ? (
        <ul className="space-y-1 text-xs text-amber-800">
          {result.warnings.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
      ) : null}

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={onToggleAdvanced}
          className="rounded-md border border-border bg-white px-2.5 py-1 text-xs font-medium text-accent hover:bg-muted/30"
        >
          {showAdvanced ? 'Hide' : 'Show'} advanced
        </button>
        <button
          type="button"
          onClick={() => setShowSteps((s) => !s)}
          className="rounded-md border border-border bg-white px-2.5 py-1 text-xs font-medium text-accent hover:bg-muted/30"
        >
          {showSteps ? 'Hide' : 'Show'} formula steps
        </button>
      </div>

      {showAdvanced ? (
        <dl className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-3">
          <div className="rounded-lg border border-border bg-white px-3 py-2">
            <dt className="text-muted-foreground">Fabric / pleat</dt>
            <dd className="font-semibold tabular-nums">
              {m(result.fabricPerPleatCm)}
            </dd>
          </div>
          <div className="rounded-lg border border-border bg-white px-3 py-2">
            <dt className="text-muted-foreground">Side seams (2Sa)</dt>
            <dd className="font-semibold tabular-nums">
              {m(result.sideSeamTotalCm)}
            </dd>
          </div>
          {result.totalFabricAreaCm2 != null ? (
            <div className="rounded-lg border border-border bg-white px-3 py-2">
              <dt className="text-muted-foreground">Approx. area</dt>
              <dd className="font-semibold tabular-nums">
                {fmt(result.totalFabricAreaCm2, 0)} cm²
              </dd>
            </div>
          ) : null}
        </dl>
      ) : null}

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
