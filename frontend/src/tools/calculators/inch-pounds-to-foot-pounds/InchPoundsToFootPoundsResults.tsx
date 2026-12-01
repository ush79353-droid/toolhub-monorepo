'use client';

import { formatTorque } from './calculation';
import {
  INCH_POUNDS_PER_FOOT_POUND,
  type InchPoundsToFootPoundsResult,
} from './types';

interface InchPoundsToFootPoundsResultsProps {
  result: InchPoundsToFootPoundsResult | null;
  invalid: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function InchPoundsToFootPoundsResults({
  result,
  invalid,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: InchPoundsToFootPoundsResultsProps) {
  if (invalid) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Enter a valid torque in inch-pounds or foot-pounds to convert.
      </p>
    );
  }

  if (!result) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Results appear here after you enter a torque.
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
          {formatTorque(result.inlbf)} in·lbf = {formatTorque(result.ftlbf)} ft·lbf
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          {result.source === 'inlbf'
            ? `ft·lbf = in·lbf ÷ ${INCH_POUNDS_PER_FOOT_POUND}`
            : `in·lbf = ft·lbf × ${INCH_POUNDS_PER_FOOT_POUND}`}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Torque units (pound-force × length). Not pounds-mass and not energy.
        </p>
      </div>

</div>
  );
}
