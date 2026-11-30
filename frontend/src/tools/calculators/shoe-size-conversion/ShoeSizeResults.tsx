'use client';

import { convertMmToLength, formatShoeSize, fmt } from './calculation';
import { BAND_LABELS } from './chart-data';
import {
  ADULT_SYSTEM_LABELS,
  CATEGORY_LABELS,
  CHILD_SYSTEM_LABELS,
  type AdultShoeSystem,
  type ChildShoeSystem,
  type ShoeSizeResult,
  type ShoeSizeSystem,
} from './types';

interface ShoeSizeResultsProps {
  result: ShoeSizeResult | null;
  sourceSystem: ShoeSizeSystem;
}

export function ShoeSizeResults({
  result,
  sourceSystem,
}: ShoeSizeResultsProps) {
  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Enter a valid shoe size or foot length to see international equivalents.
      </div>
    );
  }

  const sourceLabel =
    result.category === 'adult'
      ? ADULT_SYSTEM_LABELS[sourceSystem as AdultShoeSystem] ?? sourceSystem
      : CHILD_SYSTEM_LABELS[sourceSystem as ChildShoeSystem] ?? sourceSystem;

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-border bg-muted/15 px-4 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Selected · {CATEGORY_LABELS[result.category]}
        </p>
        <p className="mt-1 text-lg font-semibold text-accent">
          {sourceLabel}: {result.sourceValue}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Chart foot length {fmt(result.footLengthMm, 1)} mm ·{' '}
          {fmt(convertMmToLength(result.footLengthMm, 'cm'), 2)} cm ·{' '}
          {fmt(convertMmToLength(result.footLengthMm, 'in'), 2)} in
        </p>
      </div>

      {result.adult ? (
        <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
          {(
            [
              ['US Men', result.adult.usMen],
              ['US Women', result.adult.usWomen],
              ['UK / AU Men', result.adult.uk],
              ['EU', result.adult.eu],
              ['JP / CM', result.adult.jpCm],
            ] as const
          ).map(([label, value]) => (
            <div key={label}>
              <dt className="text-xs text-muted-foreground">{label}</dt>
              <dd className="text-sm font-semibold tabular-nums text-accent">
                {formatShoeSize(value)}
              </dd>
            </div>
          ))}
        </dl>
      ) : null}

      {result.child ? (
        <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
          <div>
            <dt className="text-xs text-muted-foreground">Age band</dt>
            <dd className="text-sm font-semibold text-accent">
              {BAND_LABELS[result.child.band]}
            </dd>
          </div>
          {(
            [
              ['US Child / Youth', result.child.usChild],
              ['UK Child', result.child.ukChild],
              ['EU Child', result.child.euChild],
            ] as const
          ).map(([label, value]) => (
            <div key={label}>
              <dt className="text-xs text-muted-foreground">{label}</dt>
              <dd className="text-sm font-semibold tabular-nums text-accent">
                {formatShoeSize(value)}
              </dd>
            </div>
          ))}
        </dl>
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
    </div>
  );
}
