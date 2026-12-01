'use client';

import { formatVolume } from './calculation';
import type { LitersToCentilitersResult } from './types';

interface LitersToCentilitersResultsProps {
  result: LitersToCentilitersResult | null;
  invalid: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function LitersToCentilitersResults({
  result,
  invalid,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: LitersToCentilitersResultsProps) {
  if (invalid) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Enter a valid non-negative volume in liters or centiliters to convert.
      </p>
    );
  }

  if (!result) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Results appear here after you enter a volume.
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
          {formatVolume(result.liters)} L = {formatVolume(result.centiliters)} cL
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          {result.source === 'liters'
            ? 'Centiliters = liters × 100'
            : 'Liters = centiliters ÷ 100'}
        </p>
      </div>

</div>
  );
}
