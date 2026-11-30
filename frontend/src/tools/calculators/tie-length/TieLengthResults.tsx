'use client';

import { useState } from 'react';
import { formatMeasurement, formatRangeMm } from './calculation';
import {
  CATEGORY_LABELS,
  KNOT_LABELS,
  TIP_LABELS,
  type LengthUnit,
  type TieLengthResult,
} from './types';

interface TieLengthResultsProps {
  result: TieLengthResult | null;
  displayUnit: LengthUnit;
  collarLabel: string;
}

export function TieLengthResults({
  result,
  displayUnit,
  collarLabel,
}: TieLengthResultsProps) {
  const [showSteps, setShowSteps] = useState(false);

  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Enter height to estimate a necktie length band.
      </div>
    );
  }

  const u = displayUnit === 'ft' ? 'cm' : displayUnit;

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-border bg-muted/15 px-4 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Recommended tie length · {result.confidence}
        </p>
        <p className="mt-1 text-2xl font-semibold text-accent">
          {formatRangeMm(result.recommendedMinMm, result.recommendedMaxMm, 'cm')}
        </p>
        <p className="mt-1 text-sm text-accent">
          ≈{' '}
          {formatRangeMm(
            result.recommendedMinMm,
            result.recommendedMaxMm,
            'in',
          )}
        </p>
        <p className="mt-2 text-sm font-medium text-accent">
          {CATEGORY_LABELS[result.category]}
        </p>
      </div>

      <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
        <div>
          <dt className="text-xs text-muted-foreground">Height</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {formatMeasurement(result.heightMm, u)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Collar / neck</dt>
          <dd className="text-sm font-medium text-accent">
            {collarLabel} · ~{formatMeasurement(result.neckMm, 'cm')}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Knot</dt>
          <dd className="text-sm font-medium text-accent">
            {KNOT_LABELS[result.knot]}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Tip target</dt>
          <dd className="text-sm font-medium text-accent">
            {TIP_LABELS[result.tipPosition]}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Standard tie</dt>
          <dd className="text-sm font-medium text-accent">
            {result.standardCompatible
              ? 'Often compatible'
              : 'May be short — check fit'}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Extra-long</dt>
          <dd className="text-sm font-medium text-accent">
            {result.extraLongSuggested
              ? 'Worth considering'
              : 'Usually not required'}
          </dd>
        </div>
        {result.measuredEstimateMm != null ? (
          <div className="sm:col-span-2">
            <dt className="text-xs text-muted-foreground">
              Measured budget (heuristic)
            </dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              ≈ {formatMeasurement(result.measuredEstimateMm, 'cm')}
            </dd>
          </div>
        ) : null}
      </dl>

      {result.fitNotes.length > 0 ? (
        <ul className="space-y-1 rounded-lg border border-border bg-white px-3 py-2 text-xs text-accent">
          {result.fitNotes.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      ) : null}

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
        {showSteps ? 'Hide' : 'Show'} model notes
      </button>
      {showSteps ? (
        <ul className="list-disc space-y-1 pl-5 font-mono text-xs text-accent">
          {result.formulaSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
          <li>
            Relative knot allowance (heuristic):{' '}
            {result.knotAllowanceMm} mm vs Four-in-Hand
          </li>
        </ul>
      ) : null}
    </div>
  );
}
