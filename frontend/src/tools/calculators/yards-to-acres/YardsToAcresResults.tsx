'use client';

import { formatArea } from './calculation';
import type { YardsToAcresResult } from './types';

interface YardsToAcresResultsProps {
  result: YardsToAcresResult | null;
  invalid: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function YardsToAcresResults({
  result,
  invalid,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: YardsToAcresResultsProps) {
  if (invalid) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Enter a valid non-negative area in square yards or acres to convert.
      </p>
    );
  }

  if (!result) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Results appear here after you enter an area.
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
          {formatArea(result.squareYards)} yd² = {formatArea(result.acres)} ac
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          {result.source === 'squareYards'
            ? 'Acres = square yards ÷ 4840'
            : 'Square yards = acres × 4840'}
        </p>
      </div>

</div>
  );
}
