'use client';

import {
  MM_PER_CM,
  MM_PER_FOOT,
  MM_PER_INCH,
  fmt,
  formatMeasurement,
} from './calculation';
import {
  LACING_PATTERN_LABELS,
  type LengthUnit,
  type ShoelaceResult,
} from './types';

interface ShoelaceResultsProps {
  result: ShoelaceResult | null;
  displayUnit: LengthUnit;
}

export function ShoelaceResults({
  result,
  displayUnit,
}: ShoelaceResultsProps) {
  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Enter valid eyelet pairs and spacing to estimate shoelace length.
      </div>
    );
  }

  const u = displayUnit;
  const total = formatMeasurement(result.totalLengthMm, u);
  const path = formatMeasurement(result.lacingPathMm, u);
  const free = formatMeasurement(result.freeEndMm, u);
  const rec =
    result.recommendedStandardCm != null
      ? `${result.recommendedStandardCm} cm (${formatMeasurement(result.recommendedStandardMm!, u)})`
      : 'Above largest listed standard (240 cm)';

  const rows: { label: string; value: string }[] = [
    { label: 'Lacing pattern', value: LACING_PATTERN_LABELS[result.pattern] },
    { label: 'Eyelet pairs', value: String(result.eyeletPairs) },
    {
      label: 'Horizontal spacing',
      value: formatMeasurement(result.horizontalMm, u),
    },
    {
      label: 'Vertical spacing',
      value: formatMeasurement(result.verticalMm, u),
    },
    { label: 'Lacing path', value: path },
    { label: 'Combined free-end allowance', value: free },
  ];
  if (result.eyeletAllowanceMm > 0) {
    rows.push({
      label: 'Extra allowance',
      value: formatMeasurement(result.eyeletAllowanceMm, u),
    });
  }

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-border bg-muted/15 px-4 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Estimated shoelace length
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
          {total}
        </p>
        <p className="mt-2 text-xs text-muted-foreground">
          {fmt(result.totalLengthMm, 1)} mm ·{' '}
          {fmt(result.totalLengthMm / MM_PER_CM, 2)} cm ·{' '}
          {fmt(result.totalLengthMm / MM_PER_INCH, 2)} in ·{' '}
          {fmt(result.totalLengthMm / MM_PER_FOOT, 2)} ft
        </p>
      </div>

      <div className="rounded-xl border border-border bg-white px-4 py-3">
        <p className="text-[13px] font-semibold text-accent">
          Recommended standard lace
        </p>
        <p className="mt-1 text-lg font-semibold tabular-nums text-accent">
          {rec}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Smallest common retail length that meets or exceeds the estimate.
        </p>
      </div>

      <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
        {rows.map((row) => (
          <div key={row.label} className="min-w-0">
            <dt className="text-xs text-muted-foreground">{row.label}</dt>
            <dd className="text-sm font-medium tabular-nums text-accent">
              {row.value}
            </dd>
          </div>
        ))}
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
