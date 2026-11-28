'use client';

import { convertMmToLength, formatShoeSize, fmt } from './calculation';
import {
  CATEGORY_LABELS,
  GENDER_LABELS,
  SHOE_SYSTEM_LABELS,
  type SockSizeResult,
  type SockShoeSystem,
} from './types';

interface SockSizeResultsProps {
  result: SockSizeResult | null;
  sourceSystem: SockShoeSystem;
}

export function SockSizeResults({
  result,
  sourceSystem,
}: SockSizeResultsProps) {
  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Enter a shoe size or foot length to see a recommended sock size.
      </div>
    );
  }

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-border bg-muted/15 px-4 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {CATEGORY_LABELS[result.category]}
          {result.adultGender
            ? ` · ${GENDER_LABELS[result.adultGender]}`
            : ''}
          {result.band ? ` · ${result.band}` : ''}
        </p>
        <p className="mt-1 text-2xl font-semibold text-accent">
          Sock {result.recommendedSock}
        </p>
        <p className="mt-1 text-sm text-accent">
          General size: <span className="font-semibold">{result.generalSize}</span>
        </p>
        <p className="mt-2 text-xs text-muted-foreground">
          From {SHOE_SYSTEM_LABELS[sourceSystem]} {result.sourceValue} · foot{' '}
          {fmt(result.footLengthMm, 1)} mm (
          {fmt(convertMmToLength(result.footLengthMm, 'cm'), 2)} cm /{' '}
          {fmt(convertMmToLength(result.footLengthMm, 'in'), 2)} in)
        </p>
      </div>

      <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
        <div>
          <dt className="text-xs text-muted-foreground">Foot length window</dt>
          <dd className="text-sm font-medium tabular-nums text-accent">
            {result.footMinMm}–{result.footMaxMm} mm
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">US shoe window</dt>
          <dd className="text-sm font-medium tabular-nums text-accent">
            {result.usShoeRange}
            {result.usShoe != null
              ? ` (≈ ${formatShoeSize(result.usShoe)})`
              : ''}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">UK shoe window</dt>
          <dd className="text-sm font-medium tabular-nums text-accent">
            {result.ukShoeRange}
            {result.ukShoe != null
              ? ` (≈ ${formatShoeSize(result.ukShoe)})`
              : ''}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">EU shoe window</dt>
          <dd className="text-sm font-medium tabular-nums text-accent">
            {result.euShoeRange}
            {result.euShoe != null
              ? ` (≈ ${formatShoeSize(result.euShoe)})`
              : ''}
          </dd>
        </div>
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
