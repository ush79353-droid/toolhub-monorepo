'use client';

import { useState } from 'react';
import { formatMeasurement, fmt } from './calculation';
import type { RingMeasurementUnit, RingSizeResult } from './types';

interface RingSizeResultsProps {
  result: RingSizeResult | null;
  displayUnit: RingMeasurementUnit;
}

export function RingSizeResults({
  result,
  displayUnit,
}: RingSizeResultsProps) {
  const [showSteps, setShowSteps] = useState(false);
  const u = displayUnit;

  if (!result) {
    return (
      <div className="rounded-xl border border-border bg-muted/20 p-4 text-sm text-muted-foreground">
        Enter diameter, circumference, or a known regional size to see
        international equivalents.
      </div>
    );
  }

  return (
    <div
      className="space-y-3 rounded-xl border border-border bg-muted/20 p-4"
      aria-live="polite"
    >
      <h3 className="text-sm font-semibold text-accent">
        Ring size equivalents
        {result.matchedSizeIsApproximate ? ' (nearest)' : ''}
      </h3>
      <p className="text-xs text-muted-foreground">{result.explanation}</p>

      <div className="rounded-lg border border-border bg-white px-4 py-3">
        <p className="text-xs text-muted-foreground">US &amp; Canada</p>
        <p className="text-3xl font-bold tracking-tight text-accent">
          {result.usCanada}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Ø {formatMeasurement(result.insideDiameterMm, u)} · circ{' '}
          {formatMeasurement(result.insideCircumferenceMm, u)}
        </p>
      </div>

      <dl className="grid grid-cols-2 gap-2 text-sm sm:grid-cols-3">
        <div className="rounded-lg border border-border bg-white px-3 py-2">
          <dt className="text-xs text-muted-foreground">UK &amp; Australia</dt>
          <dd className="font-semibold text-accent">{result.ukAustralia}</dd>
        </div>
        <div className="rounded-lg border border-border bg-white px-3 py-2">
          <dt className="text-xs text-muted-foreground">European / ISO</dt>
          <dd className="font-semibold text-accent">{result.europeanISO}</dd>
        </div>
        <div className="rounded-lg border border-border bg-white px-3 py-2">
          <dt className="text-xs text-muted-foreground">France</dt>
          <dd className="font-semibold text-accent">{result.french}</dd>
        </div>
        <div className="rounded-lg border border-border bg-white px-3 py-2">
          <dt className="text-xs text-muted-foreground">Germany</dt>
          <dd className="font-semibold text-accent">{result.german}</dd>
        </div>
        <div className="rounded-lg border border-border bg-white px-3 py-2">
          <dt className="text-xs text-muted-foreground">Japan</dt>
          <dd className="font-semibold text-accent">{result.japanese}</dd>
        </div>
        <div className="rounded-lg border border-border bg-white px-3 py-2">
          <dt className="text-xs text-muted-foreground">Switzerland</dt>
          <dd className="font-semibold text-accent">{result.swiss}</dd>
        </div>
      </dl>

      {result.matchedSizeIsApproximate && result.diameterDeltaMm != null ? (
        <p className="text-xs text-muted-foreground">
          Δ diameter vs chart: {fmt(result.diameterDeltaMm, 2)} mm
          {result.circumferenceDeltaMm != null
            ? ` · Δ circ ${fmt(result.circumferenceDeltaMm, 2)} mm`
            : ''}
          . Nearest standard size is shown — not automatically sized up.
        </p>
      ) : null}

      {result.warnings.length > 0 ? (
        <ul className="space-y-1 text-xs text-amber-800">
          {result.warnings.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
      ) : null}

      <p className="text-[11px] text-muted-foreground">{result.chartSource}</p>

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
