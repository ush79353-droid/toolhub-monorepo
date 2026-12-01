'use client';

import { formatLength } from './calculation';
import type { DecimeterToMeterResult } from './types';

interface DecimeterToMeterResultsProps {
  result: DecimeterToMeterResult | null;
  invalid: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function DecimeterToMeterResults({
  result,
  invalid,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: DecimeterToMeterResultsProps) {
  if (invalid) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Enter a valid length in decimeters or meters to convert.
      </p>
    );
  }

  if (!result) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Results appear here after you enter a length.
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
          {formatLength(result.decimeters)} dm = {formatLength(result.meters)} m
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          {result.source === 'decimeters'
            ? 'Meters = decimeters ÷ 10'
            : 'Decimeters = meters × 10'}
        </p>
      </div>

</div>
  );
}
