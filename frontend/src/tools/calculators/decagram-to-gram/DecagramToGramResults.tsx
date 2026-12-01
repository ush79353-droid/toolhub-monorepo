'use client';

import { formatMass } from './calculation';
import type { DecagramToGramResult } from './types';

interface DecagramToGramResultsProps {
  result: DecagramToGramResult | null;
  invalid: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function DecagramToGramResults({
  result,
  invalid,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: DecagramToGramResultsProps) {
  if (invalid) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Enter a valid non-negative mass in decagrams or grams to convert.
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
          {formatMass(result.dag)} dag = {formatMass(result.g)} g
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          {result.source === 'dag' ? 'g = dag × 10' : 'dag = g ÷ 10'}
        </p>
      </div>

</div>
  );
}
