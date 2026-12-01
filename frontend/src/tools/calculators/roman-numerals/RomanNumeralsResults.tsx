'use client';

import type { RomanResult } from './types';

interface RomanNumeralsResultsProps {
  result: RomanResult | null;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function RomanNumeralsResults({
  result,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: RomanNumeralsResultsProps) {
  if (!result) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Enter an Arabic number (1–3999) or a valid Roman numeral to see the conversion.
      </p>
    );
  }

  const isArabicMode = result.direction === 'arabic-to-roman';

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-border bg-brand-softTeal/40 px-4 py-4 sm:px-5">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {isArabicMode ? 'Roman Numeral' : 'Arabic Number'}
        </p>
        <p className="mt-1 break-all font-mono text-2xl font-semibold tracking-tight text-accent">
          {result.output}
        </p>
        <p className="mt-3 break-all font-mono text-sm tabular-nums text-accent">{result.formula}</p>
      </div>

</div>
  );
}
