'use client';

import { formatMeasurement, fmt } from './calculation';
import {
  FACE_SHAPE_LABELS,
  MODE_LABELS,
  type LengthUnit,
  type SunglassesResult,
} from './types';

interface SunglassesResultsProps {
  result: SunglassesResult | null;
  displayUnit: LengthUnit;
}

export function SunglassesResults({
  result,
  displayUnit,
}: SunglassesResultsProps) {
  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Enter face or frame measurements to estimate sunglasses size.
      </div>
    );
  }

  const u = displayUnit;

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-border bg-muted/15 px-4 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {MODE_LABELS[result.mode]}
        </p>
        <p className="mt-1 text-2xl font-semibold text-accent">
          {result.recommendedSize
            ? `Size ${result.recommendedSize}`
            : 'Size unavailable'}
        </p>
        {result.recommendedRangeMm ? (
          <p className="mt-1 text-sm text-accent">
            Frame width ≈ {result.recommendedRangeMm.min}–
            {result.recommendedRangeMm.max} mm (
            {formatMeasurement(result.recommendedRangeMm.min, u)}–
            {formatMeasurement(result.recommendedRangeMm.max, u)})
          </p>
        ) : null}
        <p className="mt-2 text-xs text-muted-foreground">{result.fitAssessment}</p>
      </div>

      <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
        {result.nominalLensBridgeMm != null ? (
          <div>
            <dt className="text-xs text-muted-foreground">
              Nominal 2L+B (not overall width)
            </dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {formatMeasurement(result.nominalLensBridgeMm, u)}
            </dd>
          </div>
        ) : null}
        {result.estimatedFrameWidthMm != null ? (
          <div>
            <dt className="text-xs text-muted-foreground">Estimated F = N+E</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {formatMeasurement(result.estimatedFrameWidthMm, u)}
            </dd>
          </div>
        ) : null}
        {result.actualFrameWidthMm != null ? (
          <div>
            <dt className="text-xs text-muted-foreground">Overall frame width</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {formatMeasurement(result.actualFrameWidthMm, u)}
            </dd>
          </div>
        ) : null}
        {result.widthDifferenceMm != null ? (
          <div>
            <dt className="text-xs text-muted-foreground">
              Frame − face (D)
            </dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {fmt(result.widthDifferenceMm, 1)} mm
            </dd>
          </div>
        ) : null}
        {result.lensWidthSuggestion ? (
          <div>
            <dt className="text-xs text-muted-foreground">Typical lens width</dt>
            <dd className="text-sm font-medium text-accent">
              {result.lensWidthSuggestion}
            </dd>
          </div>
        ) : null}
        {result.bridgeSuggestion ? (
          <div>
            <dt className="text-xs text-muted-foreground">Typical bridge</dt>
            <dd className="text-sm font-medium text-accent">
              {result.bridgeSuggestion}
            </dd>
          </div>
        ) : null}
        {result.templeSuggestion ? (
          <div>
            <dt className="text-xs text-muted-foreground">Typical temple</dt>
            <dd className="text-sm font-medium text-accent">
              {result.templeSuggestion}
            </dd>
          </div>
        ) : null}
        {result.faceShape ? (
          <div className="sm:col-span-2">
            <dt className="text-xs text-muted-foreground">
              Style tips · {FACE_SHAPE_LABELS[result.faceShape]}
            </dt>
            <dd className="text-sm text-accent">
              {result.frameStyles.join(' · ')}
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
    </div>
  );
}
