'use client';

import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';

import * as React from 'react';
import { formatPressure } from './calculation';
import { PRESSURE_UNIT_LABEL, type BarToPsiResult } from './types';

interface BarToPsiResultsProps {
  result: BarToPsiResult | null;
  invalid: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function BarToPsiResults({
  result,
  invalid,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: BarToPsiResultsProps) {

  if (invalid) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Enter a non-negative pressure to convert. Absolute pressure cannot be negative.
      </p>
    );
  }

  if (!result) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Results appear here after you enter a pressure.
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
          Conversion result
        </p>
        <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-accent sm:text-xl">
          {formatPressure(result.primary)} {PRESSURE_UNIT_LABEL[result.primaryUnit]} ={' '}
          {formatPressure(result.secondary)} {PRESSURE_UNIT_LABEL[result.secondaryUnit]}
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          {formatPressure(result.bar)} bar ≈ {formatPressure(result.psi)} psi
        </p>
        <p className="mt-2 font-mono text-xs text-muted-foreground">{result.explanation}</p>
      </div>

<CalculatorActionsBar
          onReload={() => { if (typeof window !== 'undefined') window.location.reload(); }}
          onClear={() => { if (typeof window !== 'undefined') window.location.reload(); }}
          clearDisabled={false}
        />
    </div>
  );
}
