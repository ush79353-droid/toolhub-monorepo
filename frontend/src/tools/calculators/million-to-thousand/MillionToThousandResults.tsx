'use client';

import type { MillionThousandResult } from './types';

interface MillionToThousandResultsProps {
  result: MillionThousandResult | null;
  invalid: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function MillionToThousandResults({
  result,
  invalid,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: MillionToThousandResultsProps) {
  if (invalid) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Enter a valid millions, thousands, or decimal value to convert.
      </p>
    );
  }

  if (!result) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Results appear here after you enter a value in any field.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-border bg-brand-softTeal/40 px-4 py-4 sm:px-5">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Conversion summary
        </p>
        <p className="mt-3 font-mono text-base font-semibold tabular-nums text-accent">
          {result.millionsDisplay} million = {result.thousandsDisplay} thousand
        </p>
        <div className="mt-3 space-y-1 text-xs text-muted-foreground">
          <p>
            Decimal:{' '}
            <span className="font-mono tabular-nums text-accent">{result.decimalGrouped}</span>
          </p>
          <p className="font-mono tabular-nums text-accent">{result.scientificNotation}</p>
          <p>E notation: {result.scientificE}</p>
        </div>
      </div>

</div>
  );
}
