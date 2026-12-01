'use client';

import type { DecimalOctalResult } from './types';

interface DecimalToOctalResultsProps {
  result: DecimalOctalResult | null;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function DecimalToOctalResults({
  result,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: DecimalToOctalResultsProps) {
  if (!result) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Enter a decimal or octal whole number to see the conversion.
      </p>
    );
  }

  const isDecimalMode = result.direction === 'decimal-to-octal';

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-border bg-brand-softTeal/40 px-4 py-4 sm:px-5">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {isDecimalMode ? 'Octal Number' : 'Decimal Number'}
        </p>
        <p className="mt-1 break-all font-mono text-2xl font-semibold tabular-nums tracking-tight text-accent">
          {result.output}
        </p>
        <p className="mt-3 break-all font-mono text-sm tabular-nums text-accent">{result.formula}</p>
      </div>

</div>
  );
}
