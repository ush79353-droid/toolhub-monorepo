'use client';

import { useState } from 'react';
import { BathroomMirrorDiagram } from './BathroomMirrorDiagram';
import { MIRROR_TYPE_LABELS, type BathroomMirrorResult } from './types';
import { formatMeasurement } from './calculation';

interface BathroomMirrorResultsProps {
  result: BathroomMirrorResult | null;
}

export function BathroomMirrorResults({ result }: BathroomMirrorResultsProps) {
  const [showSteps, setShowSteps] = useState(false);

  if (!result) {
    return (
      <div className="space-y-3">
        <BathroomMirrorDiagram result={null} error />
        <div
          className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
          role="status"
        >
          Enter vanity and ceiling measurements to get mirror size guidelines.
        </div>
      </div>
    );
  }

  const u = result.unit;

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-border bg-muted/15 px-4 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Recommended mirror size
        </p>
        <p className="mt-1 text-2xl font-semibold text-accent">
          {result.sizeLabel}
        </p>
        <p className="mt-1 text-sm text-accent">
          {MIRROR_TYPE_LABELS[result.mirrorType]} · guideline only
        </p>
      </div>

      <BathroomMirrorDiagram result={result} />

      <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
        <div>
          <dt className="text-xs text-muted-foreground">Vanity</dt>
          <dd className="text-sm font-semibold text-accent">
            {formatMeasurement(result.vanityWidthMm, u)} W ·{' '}
            {formatMeasurement(result.vanityHeightMm, u)} H
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Ceiling height</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {formatMeasurement(result.ceilingHeightMm, u)}
          </dd>
        </div>
        {result.recommendedDiameterMm != null &&
        (result.mirrorType === 'circular' ||
          result.doubleMirrorShape === 'circular') ? (
          <div>
            <dt className="text-xs text-muted-foreground">Diameter</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {formatMeasurement(result.recommendedDiameterMm, u)}
            </dd>
          </div>
        ) : (
          <>
            <div>
              <dt className="text-xs text-muted-foreground">
                Mirror width{result.mirrorCount > 1 ? ' (each)' : ''}
              </dt>
              <dd className="text-sm font-semibold tabular-nums text-accent">
                {result.recommendedWidthMm != null
                  ? formatMeasurement(result.recommendedWidthMm, u)
                  : '—'}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">
                Mirror height{result.mirrorCount > 1 ? ' (each)' : ''}
              </dt>
              <dd className="text-sm font-semibold tabular-nums text-accent">
                {result.recommendedHeightMm != null
                  ? formatMeasurement(result.recommendedHeightMm, u)
                  : '—'}
              </dd>
            </div>
          </>
        )}
        <div>
          <dt className="text-xs text-muted-foreground">Bottom height</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {formatMeasurement(result.bottomHeightMm, u)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Top height</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {formatMeasurement(result.topHeightMm, u)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Center height</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {formatMeasurement(result.centerHeightMm, u)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Gap above vanity</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {formatMeasurement(result.vanityGapMm, u)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">
            Actual ceiling clearance
          </dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {formatMeasurement(result.actualCeilingClearanceMm, u)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Side margin (each)</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {formatMeasurement(result.sideMarginMm, u)}
          </dd>
        </div>
        {result.doubleMirrorGapMm != null ? (
          <div>
            <dt className="text-xs text-muted-foreground">
              Gap between mirrors
            </dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {formatMeasurement(result.doubleMirrorGapMm, u)}
            </dd>
          </div>
        ) : null}
      </dl>

      <p className="text-xs text-muted-foreground">{result.explanation}</p>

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
