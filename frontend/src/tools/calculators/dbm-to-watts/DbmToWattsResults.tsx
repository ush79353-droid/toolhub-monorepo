'use client';

import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';

import * as React from 'react';
import { MODE_META, type ConversionMode } from './types';

interface DbmToWattsResultsProps {
  mode: ConversionMode;
  inputDisplay: string | null;
  outputDisplay: string | null;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function DbmToWattsResults({
  mode,
  inputDisplay,
  outputDisplay,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: DbmToWattsResultsProps) {
  const meta = MODE_META[mode];

  if (inputDisplay == null || outputDisplay == null) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Select a conversion type and enter a power value. Results update instantly.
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
        <p className="mt-2 font-mono text-lg font-semibold tabular-nums text-accent">
          {outputDisplay} {meta.outputUnit}
        </p>
        <p className="mt-1 font-mono text-sm tabular-nums text-accent">
          from {inputDisplay} {meta.inputUnit}
        </p>
        <p className="mt-3 text-xs text-muted-foreground">{meta.formulaShare}</p>
      </div>

<CalculatorActionsBar
          onReload={() => { if (typeof window !== 'undefined') window.location.reload(); }}
          onClear={() => { if (typeof window !== 'undefined') window.location.reload(); }}
          clearDisabled={false}
        />
    </div>
  );
}
