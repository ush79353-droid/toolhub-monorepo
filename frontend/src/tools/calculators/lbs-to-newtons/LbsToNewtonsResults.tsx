'use client';

import { formatForce } from './calculation';
import { NEWTONS_PER_POUND_FORCE, type LbsToNewtonsResult } from './types';

interface LbsToNewtonsResultsProps {
  result: LbsToNewtonsResult | null;
  invalid: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function LbsToNewtonsResults({
  result,
  invalid,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: LbsToNewtonsResultsProps) {
  if (invalid) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Enter a valid force in pounds-force or newtons to convert.
      </p>
    );
  }

  if (!result) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Results appear here after you enter a force.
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
          {formatForce(result.lbf)} lbf = {formatForce(result.newtons)} N
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          {result.source === 'lbf'
            ? `N = lbf × ${formatForce(NEWTONS_PER_POUND_FORCE)}`
            : `lbf = N ÷ ${formatForce(NEWTONS_PER_POUND_FORCE)}`}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Force units (pound-force ↔ newton). Not pounds-mass and not torque (N·m).
        </p>
      </div>

</div>
  );
}
