'use client';

import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';

import * as React from 'react';
interface CgsSystemResultsProps {
  quantityLabel: string;
  siLine: string | null;
  cgsLine: string | null;
  formula: string;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function CgsSystemResults({
  quantityLabel,
  siLine,
  cgsLine,
  formula,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: CgsSystemResultsProps) {

  if (!siLine || !cgsLine) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Enter an SI or CGS value for {quantityLabel}. Conversion uses {formula}.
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
          {quantityLabel}
        </p>
        <ul className="mt-2 space-y-1 font-mono text-sm tabular-nums text-accent">
          <li>SI: {siLine}</li>
          <li>CGS: {cgsLine}</li>
        </ul>
        <p className="mt-3 text-xs text-muted-foreground">{formula}</p>
      </div>

<CalculatorActionsBar
          onReload={() => { if (typeof window !== 'undefined') window.location.reload(); }}
          onClear={() => { if (typeof window !== 'undefined') window.location.reload(); }}
          clearDisabled={false}
        />
    </div>
  );
}
