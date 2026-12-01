'use client';

import { formatFlowNumber, fromMeters, fromSquareMeters } from './calculation';
import type { PsiToGpmResult } from './types';

interface PsiToGpmResultsProps {
  result: PsiToGpmResult | null;
  invalid: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function PsiToGpmResults({
  result,
  invalid,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: PsiToGpmResultsProps) {
  if (invalid) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Enter valid inlet and exit pressures, pipe size, density, and Cd to estimate flow.
      </p>
    );
  }

  if (!result) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Results appear here after you enter pressure and pipe diameter (or area).
      </p>
    );
  }

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-border bg-brand-softTeal/40 px-4 py-4 sm:px-5">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Ideal flow estimate
        </p>
        <p className="mt-1 text-2xl font-bold tabular-nums tracking-tight text-accent sm:text-3xl">
          {formatFlowNumber(result.flowUsGpm)} US gpm
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          Diameter {formatFlowNumber(fromMeters(result.diameterM, 'cm'))} cm · Area{' '}
          {formatFlowNumber(fromSquareMeters(result.areaM2, 'cm2'))} cm² · Cd{' '}
          {formatFlowNumber(result.dischargeCoefficient)} · ρ{' '}
          {formatFlowNumber(result.densityKgM3)} kg/m³
        </p>
        <p className="mt-1 text-xs text-muted-foreground">{result.modelNote}</p>
      </div>

</div>
  );
}
