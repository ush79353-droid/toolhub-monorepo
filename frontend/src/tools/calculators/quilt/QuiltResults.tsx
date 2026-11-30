'use client';

import { useState } from 'react';
import { formatMeasurement, fmt } from './calculation';
import {
  FABRIC_TYPE_LABELS,
  ORIENTATION_LABELS,
  type LengthUnit,
  type QuiltResult,
} from './types';

interface QuiltResultsProps {
  result: QuiltResult | null;
  displayUnit: LengthUnit;
  showAdvanced: boolean;
}

export function QuiltResults({
  result,
  displayUnit,
  showAdvanced,
}: QuiltResultsProps) {
  const [showSteps, setShowSteps] = useState(false);
  const u = displayUnit;

  if (!result) {
    return (
      <div className="rounded-xl border border-border bg-muted/20 p-4 text-sm text-muted-foreground">
        Enter quilt dimensions and bolt width to estimate backing or batting
        yardage.
      </div>
    );
  }

  const m = (cm: number) => formatMeasurement(cm, u);

  return (
    <div
      className="space-y-3 rounded-xl border border-border bg-muted/20 p-4"
      aria-live="polite"
    >
      <h3 className="text-sm font-semibold text-accent">
        {FABRIC_TYPE_LABELS[result.fabricType]} fabric
      </h3>
      <p className="text-xs text-muted-foreground">{result.explanation}</p>

      <div className="rounded-lg border border-border bg-white px-4 py-3">
        <p className="text-xs text-muted-foreground">Total fabric to buy</p>
        <p className="text-3xl font-bold tracking-tight text-accent tabular-nums">
          {fmt(result.fabricMeters, 2)} m
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          {fmt(result.fabricYardageYd, 2)} yd · {result.panelCount} panel
          {result.panelCount === 1 ? '' : 's'} · {result.selectedLayout} layout
        </p>
      </div>

      <dl className="grid grid-cols-2 gap-2 text-sm sm:grid-cols-3">
        <div className="rounded-lg border border-border bg-white px-3 py-2">
          <dt className="text-xs text-muted-foreground">Required width</dt>
          <dd className="font-semibold text-accent tabular-nums">
            {m(result.requiredWidthCm)}
          </dd>
        </div>
        <div className="rounded-lg border border-border bg-white px-3 py-2">
          <dt className="text-xs text-muted-foreground">Required length</dt>
          <dd className="font-semibold text-accent tabular-nums">
            {m(result.requiredLengthCm)}
          </dd>
        </div>
        <div className="rounded-lg border border-border bg-white px-3 py-2">
          <dt className="text-xs text-muted-foreground">Panels / strips</dt>
          <dd className="font-semibold text-accent tabular-nums">
            {result.panelCount}
          </dd>
        </div>
        <div className="rounded-lg border border-border bg-white px-3 py-2">
          <dt className="text-xs text-muted-foreground">Cut per panel</dt>
          <dd className="font-semibold text-accent tabular-nums">
            {m(result.cuttingLengthPerPanelCm)}
          </dd>
        </div>
        <div className="rounded-lg border border-border bg-white px-3 py-2">
          <dt className="text-xs text-muted-foreground">Assembled span</dt>
          <dd className="font-semibold text-accent tabular-nums">
            {m(result.assembledWidthCm)}
          </dd>
        </div>
        <div className="rounded-lg border border-border bg-white px-3 py-2">
          <dt className="text-xs text-muted-foreground">Layer area</dt>
          <dd className="font-semibold text-accent tabular-nums">
            {fmt(result.areaCm2, 0)} cm²
          </dd>
        </div>
      </dl>

      {result.purchaseLengthCm !== result.totalFabricLengthCm ? (
        <div className="rounded-lg border border-border bg-white px-3 py-2 text-sm">
          <p className="text-xs text-muted-foreground">Rounded purchase</p>
          <p className="font-semibold text-accent tabular-nums">
            {fmt(result.purchaseMeters, 2)} m · {fmt(result.purchaseYards, 2)} yd
          </p>
        </div>
      ) : null}

      {result.savingsCm != null && result.savingsCm > 0.5 ? (
        <p className="text-xs text-muted-foreground">
          Non-directional choice saves ~{m(result.savingsCm)} vs the other
          layout ({ORIENTATION_LABELS[result.orientation]}).
        </p>
      ) : null}

      {result.warnings.length > 0 ? (
        <ul className="space-y-1 text-xs text-amber-800">
          {result.warnings.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
      ) : null}

      {showAdvanced ? (
        <dl className="grid grid-cols-2 gap-2 text-xs">
          <div className="rounded-lg border border-border bg-white px-3 py-2">
            <dt className="text-muted-foreground">Orientation</dt>
            <dd className="font-semibold">
              {ORIENTATION_LABELS[result.orientation]}
            </dd>
          </div>
          <div className="rounded-lg border border-border bg-white px-3 py-2">
            <dt className="text-muted-foreground">Seam loss T</dt>
            <dd className="font-semibold tabular-nums">
              {m(result.seamLossPerJoinCm)}
            </dd>
          </div>
          <div className="rounded-lg border border-border bg-white px-3 py-2">
            <dt className="text-muted-foreground">Bolt width</dt>
            <dd className="font-semibold tabular-nums">
              {m(result.boltWidthCm)}
            </dd>
          </div>
          <div className="rounded-lg border border-border bg-white px-3 py-2">
            <dt className="text-muted-foreground">Overhang / side</dt>
            <dd className="font-semibold tabular-nums">
              {m(result.overhangCm)}
            </dd>
          </div>
        </dl>
      ) : null}

      <button
        type="button"
        onClick={() => setShowSteps((s) => !s)}
        className="rounded-md border border-border bg-white px-2.5 py-1 text-xs font-medium text-accent hover:bg-muted/30"
      >
        {showSteps ? 'Hide' : 'Show'} formula steps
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
