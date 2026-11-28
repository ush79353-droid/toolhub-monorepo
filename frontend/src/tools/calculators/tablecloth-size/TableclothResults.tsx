'use client';

import { useState } from 'react';
import { formatArea, formatMeasurement } from './calculation';
import {
  DROP_STYLE_LABELS,
  SHAPE_LABELS,
  type LengthUnit,
  type TableclothResult,
} from './types';

interface TableclothResultsProps {
  result: TableclothResult | null;
  displayUnit: LengthUnit;
}

function sizeHeadline(result: TableclothResult, unit: LengthUnit): string {
  if (result.finishedDiameterMm != null) {
    return `${formatMeasurement(result.finishedDiameterMm, unit)} diameter`;
  }
  if (result.finishedLengthMm != null && result.finishedWidthMm != null) {
    const a = formatMeasurement(result.finishedLengthMm, unit);
    const b = formatMeasurement(result.finishedWidthMm, unit);
    return result.shape === 'oval' ? `${a} × ${b} oval` : `${a} × ${b}`;
  }
  return '—';
}

export function TableclothResults({
  result,
  displayUnit,
}: TableclothResultsProps) {
  const [showSteps, setShowSteps] = useState(false);

  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Enter table dimensions and drop to calculate tablecloth size.
      </div>
    );
  }

  const u = displayUnit;

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-border bg-muted/15 px-4 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Recommended tablecloth size
        </p>
        <p className="mt-1 text-2xl font-semibold text-accent">
          {sizeHeadline(result, u)}
        </p>
        <p className="mt-1 text-sm text-accent">
          {SHAPE_LABELS[result.shape]} · {DROP_STYLE_LABELS[result.dropStyle]}{' '}
          drop ({formatMeasurement(result.dropMm, u)})
        </p>
        <p className="mt-2 text-xs text-muted-foreground">
          Finished area ≈ {formatArea(result.finishedAreaMm2, u)}
        </p>
      </div>

      <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
        {result.tableLengthMm != null ? (
          <div>
            <dt className="text-xs text-muted-foreground">
              {result.shape === 'square' ? 'Table side' : 'Table length'}
            </dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {formatMeasurement(result.tableLengthMm, u)}
            </dd>
          </div>
        ) : null}
        {result.tableWidthMm != null && result.shape !== 'square' ? (
          <div>
            <dt className="text-xs text-muted-foreground">Table width</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {formatMeasurement(result.tableWidthMm, u)}
            </dd>
          </div>
        ) : null}
        {result.tableDiameterMm != null ? (
          <div>
            <dt className="text-xs text-muted-foreground">Table diameter</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {formatMeasurement(result.tableDiameterMm, u)}
            </dd>
          </div>
        ) : null}
        {result.tableHeightMm != null ? (
          <div>
            <dt className="text-xs text-muted-foreground">Table height</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {formatMeasurement(result.tableHeightMm, u)}
            </dd>
          </div>
        ) : null}
        {result.floorClearanceMm != null &&
        result.dropStyle === 'floor-length' ? (
          <div>
            <dt className="text-xs text-muted-foreground">Floor clearance</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {formatMeasurement(result.floorClearanceMm, u)}
            </dd>
          </div>
        ) : null}
        {result.finishedLengthMm != null ? (
          <div>
            <dt className="text-xs text-muted-foreground">Finished length</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {formatMeasurement(result.finishedLengthMm, u)}
            </dd>
          </div>
        ) : null}
        {result.finishedWidthMm != null ? (
          <div>
            <dt className="text-xs text-muted-foreground">Finished width</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {formatMeasurement(result.finishedWidthMm, u)}
            </dd>
          </div>
        ) : null}
        {result.finishedDiameterMm != null ? (
          <div>
            <dt className="text-xs text-muted-foreground">Finished diameter</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {formatMeasurement(result.finishedDiameterMm, u)}
            </dd>
          </div>
        ) : null}
        {result.cutLengthMm != null && result.cutWidthMm != null ? (
          <div className="sm:col-span-2">
            <dt className="text-xs text-muted-foreground">
              Cut dimensions (with hem)
            </dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {result.cutDiameterMm != null
                ? `${formatMeasurement(result.cutDiameterMm, u)} diameter square`
                : `${formatMeasurement(result.cutLengthMm, u)} × ${formatMeasurement(result.cutWidthMm, u)}`}
            </dd>
          </div>
        ) : null}
        {result.fabricLengthRequiredMm != null ? (
          <div className="sm:col-span-2">
            <dt className="text-xs text-muted-foreground">
              Fabric along bolt (approx.)
            </dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {formatMeasurement(result.fabricLengthRequiredMm, u)}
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

      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.explanation}
      </p>

      <button
        type="button"
        className="text-xs font-medium text-primary underline-offset-2 hover:underline"
        onClick={() => setShowSteps((s) => !s)}
        aria-expanded={showSteps}
      >
        {showSteps ? 'Hide' : 'Show'} formulas
      </button>
      {showSteps ? (
        <ul className="list-disc space-y-1 pl-5 font-mono text-xs text-accent">
          {result.formulaSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
