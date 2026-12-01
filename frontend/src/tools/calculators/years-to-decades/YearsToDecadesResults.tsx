'use client';

import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';

import * as React from 'react';
interface YearsToDecadesResultsProps {
  years: string | null;
  decades: string | null;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function YearsToDecadesResults({
  years,
  decades,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: YearsToDecadesResultsProps) {

  if (years == null || decades == null) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Enter years or decades to convert. One decade is exactly 10 years.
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
        <p className="mt-2 font-mono text-sm tabular-nums text-accent">
          {years} years = {decades} decades
        </p>
        <p className="mt-3 text-xs text-muted-foreground">Decades = Years ÷ 10 · Years = Decades × 10</p>
      </div>

<CalculatorActionsBar
          onReload={() => { if (typeof window !== 'undefined') window.location.reload(); }}
          onClear={() => { if (typeof window !== 'undefined') window.location.reload(); }}
          clearDisabled={false}
        />
    </div>
  );
}
