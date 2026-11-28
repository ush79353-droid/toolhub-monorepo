'use client';

import { useState } from 'react';
import { BedSizeDiagram } from './BedSizeDiagram';
import {
  formatBedDimensions,
  formatMeasurement,
  fmt,
} from './calculation';
import { REGION_LABELS, type BedSizeResult } from './types';

interface BedSizeResultsProps {
  result: BedSizeResult | null;
}

const FIT_LABEL: Record<
  NonNullable<BedSizeResult['roomFitStatus']>,
  string
> = {
  'fits-with-clearance': 'Fits with selected clearance',
  'fits-geometry-only': 'Fits geometrically (tight)',
  'fits-reduced-clearance': 'Fits with reduced clearance',
  'does-not-fit': 'Does not fit',
};

export function BedSizeResults({ result }: BedSizeResultsProps) {
  const [showSteps, setShowSteps] = useState(false);

  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Enter your height and preferences to recommend a mattress size.
      </div>
    );
  }

  const u = result.heightUnit;
  const bed = result.recommended;

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-border bg-muted/15 px-4 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Recommended mattress size
        </p>
        {bed ? (
          <>
            <p className="mt-1 text-2xl font-semibold text-accent">
              {bed.name}
            </p>
            <p className="mt-1 text-sm text-accent">
              {formatBedDimensions(bed, u)}
              {u !== 'cm' ? (
                <span className="text-muted-foreground">
                  {' '}
                  ({formatBedDimensions(bed, 'cm')})
                </span>
              ) : (
                <span className="text-muted-foreground">
                  {' '}
                  ({formatBedDimensions(bed, 'in')})
                </span>
              )}
            </p>
          </>
        ) : (
          <p className="mt-1 text-sm font-medium text-rose-700">
            No matching standard size found. Consider a custom mattress or a
            different regional size.
          </p>
        )}
      </div>

      <BedSizeDiagram result={result} />

      <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
        <div>
          <dt className="text-xs text-muted-foreground">Minimum length</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {formatMeasurement(result.minimumLengthCm, u)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Extra legroom</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {formatMeasurement(result.extraLegroomCm, 'cm')}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Region</dt>
          <dd className="text-sm font-medium text-accent">
            {REGION_LABELS[result.region]}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Sleepers</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {result.sleeperCount}
          </dd>
        </div>
        {result.widthPerSleeperCm != null ? (
          <div>
            <dt className="text-xs text-muted-foreground">Width per sleeper</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {formatMeasurement(result.widthPerSleeperCm, u)}
            </dd>
          </div>
        ) : null}
        {result.mattressAreaM2 != null ? (
          <div>
            <dt className="text-xs text-muted-foreground">Mattress area</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {fmt(result.mattressAreaM2, 3)} m²
              {result.mattressAreaIn2 != null
                ? ` · ${fmt(result.mattressAreaIn2, 0)} in²`
                : ''}
            </dd>
          </div>
        ) : null}
        {result.roomFitStatus ? (
          <div className="sm:col-span-2">
            <dt className="text-xs text-muted-foreground">Room fit</dt>
            <dd className="text-sm font-medium text-accent">
              {FIT_LABEL[result.roomFitStatus]}
              {result.roomFitDetail ? (
                <span className="mt-0.5 block text-xs font-normal text-muted-foreground">
                  {result.roomFitDetail}
                </span>
              ) : null}
            </dd>
          </div>
        ) : null}
      </dl>

      {result.alternatives.length > 0 ? (
        <div className="rounded-xl border border-border px-4 py-3">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Alternatives (≥ min length)
          </p>
          <ul className="mt-2 space-y-1 text-sm text-accent">
            {result.alternatives.map((a) => (
              <li key={a.id}>
                {a.name} — {formatBedDimensions(a, u)}
                {a.specialty ? ' (specialty)' : ''}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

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
