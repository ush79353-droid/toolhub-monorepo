'use client';

import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';

import * as React from 'react';
interface CentsToDollarsResultsProps {
  cents: string | null;
  dollars: string | null;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function CentsToDollarsResults({
  cents,
  dollars,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: CentsToDollarsResultsProps) {

  if (cents == null || dollars == null) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Enter cents or dollars. Conversion uses 100 cents = 1 US dollar.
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
        <p className="mt-1 font-mono text-sm tabular-nums text-accent">{cents} ¢</p>
        <p className="mt-3 text-xs text-muted-foreground">
          Dollars = Cents ÷ 100 · Cents = Dollars × 100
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
