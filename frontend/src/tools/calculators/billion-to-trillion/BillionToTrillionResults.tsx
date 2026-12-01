'use client';

import type { BillionTrillionResult } from './types';

interface BillionToTrillionResultsProps {
  result: BillionTrillionResult | null;
  invalid: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function BillionToTrillionResults({
  result,
  invalid,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: BillionToTrillionResultsProps) {
  if (invalid) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Enter a valid billion, trillion, or scientific-notation value to convert.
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
        <div className="mt-3 space-y-1.5 text-sm text-accent">
          <p className="font-mono text-base font-semibold tabular-nums">
            {result.billionDisplay} billion = {result.trillionDisplay} trillion
          </p>
          <p className="text-xs text-muted-foreground">
            Absolute: {result.absoluteGrouped}
          </p>
          <p className="font-mono text-sm tabular-nums">{result.scientificNotation}</p>
          <p className="text-xs text-muted-foreground">E notation: {result.scientificE}</p>
        </div>
      </div>

</div>
  );
}
