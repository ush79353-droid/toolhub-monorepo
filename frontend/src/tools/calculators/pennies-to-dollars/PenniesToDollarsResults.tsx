'use client';

import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';

import * as React from 'react';
interface PenniesToDollarsResultsProps {
  pennies: string | null;
  dollars: string | null;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function PenniesToDollarsResults({
  pennies,
  dollars,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: PenniesToDollarsResultsProps) {

  if (pennies == null || dollars == null) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Enter pennies or dollars. Conversion uses 100 pennies = $1.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      <div
        className="rounded-xl border border-border bg-brand-softTeal/40 px-4 py-4 sm:px-5"
        aria-live="polite"
      >
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Conversion summary
        </p>
        <p className="mt-2 font-mono text-lg font-semibold tabular-nums text-accent">{dollars}</p>
        <p className="mt-1 font-mono text-sm tabular-nums text-accent">{pennies} ¢</p>
        <p className="mt-3 text-xs text-muted-foreground">
          Dollars = Pennies ÷ 100 · Pennies = Dollars × 100
        </p>
      </div>

<CalculatorActionsBar
          onReload={() => { if (typeof window !== 'undefined') window.location.reload(); }}
          onClear={() => { if (typeof window !== 'undefined') window.location.reload(); }}
          clearDisabled={false}
        />
    </div>
  );
}
