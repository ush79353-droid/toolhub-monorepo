'use client';

import { formatMass } from './calculation';
import { GRAMS_PER_AVOIRDUPOIS_OUNCE, type GramsToOuncesResult } from './types';

interface GramsToOuncesResultsProps {
  result: GramsToOuncesResult | null;
  invalid: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function GramsToOuncesResults({
  result,
  invalid,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: GramsToOuncesResultsProps) {
  if (invalid) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Enter a valid non-negative mass in grams or ounces to convert.
      </p>
    );
  }

  if (!result) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Results appear here after you enter a mass.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-border bg-brand-softTeal/40 px-4 py-4 sm:px-5">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Conversion
        </p>
        <p className="mt-1 text-2xl font-bold tabular-nums tracking-tight text-accent sm:text-3xl">
          {formatMass(result.g)} g ≈ {formatMass(result.oz)} oz
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          {result.source === 'g'
            ? `oz = g ÷ ${GRAMS_PER_AVOIRDUPOIS_OUNCE}`
            : `g = oz × ${GRAMS_PER_AVOIRDUPOIS_OUNCE}`}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Avoirdupois ounces (mass). Not fluid ounces.
        </p>
      </div>

</div>
  );
}
