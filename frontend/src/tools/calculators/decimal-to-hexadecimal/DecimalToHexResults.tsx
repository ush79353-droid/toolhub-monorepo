'use client';

import type { DecimalHexResult } from './types';

interface DecimalToHexResultsProps {
  result: DecimalHexResult | null;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function DecimalToHexResults({
  result,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: DecimalToHexResultsProps) {
  if (!result) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Enter a decimal or hexadecimal value to see the conversion.
      </p>
    );
  }

  const isDecimalMode = result.direction === 'decimal-to-hex';

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-border bg-brand-softTeal/40 px-4 py-4 sm:px-5">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {isDecimalMode ? 'Hexadecimal' : 'Decimal'}
        </p>
        <p className="mt-1 break-all font-mono text-2xl font-semibold tabular-nums tracking-tight text-accent">
          {result.output}
        </p>
        <p className="mt-3 break-all font-mono text-sm tabular-nums text-accent">{result.formula}</p>
        {!isDecimalMode ? (
          <p className="mt-2 text-xs text-muted-foreground">
            {result.representation === 'signed-16'
              ? 'Signed 16-bit two\'s complement'
              : 'Unsigned hexadecimal'}
          </p>
        ) : result.fixedWidth || result.input.startsWith('-') ? (
          <p className="mt-2 text-xs text-muted-foreground">16-bit two&apos;s-complement style</p>
        ) : null}
      </div>

</div>
  );
}
