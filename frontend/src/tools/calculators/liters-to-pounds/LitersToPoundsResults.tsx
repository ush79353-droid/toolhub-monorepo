'use client';

import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';

import * as React from 'react';
import { formatMeasure } from './calculation';
import { DENSITY_UNIT_OPTIONS, type LitersToPoundsResult } from './types';

interface LitersToPoundsResultsProps {
  result: LitersToPoundsResult | null;
  invalid: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function LitersToPoundsResults({
  result,
  invalid,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: LitersToPoundsResultsProps) {

  if (invalid) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Enter a positive density and a non-negative volume or mass to convert.
      </p>
    );
  }

  if (!result) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Results appear here after you enter liters or pounds with a valid density.
      </p>
    );
  }

  const densityUnitLabel =
    DENSITY_UNIT_OPTIONS.find((o) => o.value === result.densityUnit)?.label ?? result.densityUnit;

  return (
    <div className="space-y-4">
      <div
        className="rounded-xl border border-border bg-brand-softTeal/40 px-4 py-4 sm:px-5"
        aria-live="polite"
      >
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Conversion result
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          {result.substanceName}
          {result.densityApproximate ? ' · approximate density' : ''}
        </p>
        <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-accent sm:text-xl">
          {formatMeasure(result.liters)} L = {formatMeasure(result.pounds)} lb
        </p>
        <p className="mt-2 font-mono text-xs text-muted-foreground">
          Density {formatMeasure(result.densityValue)} {densityUnitLabel} (
          {formatMeasure(result.densityKgPerL)} kg/L) · {formatMeasure(result.kilograms)} kg
        </p>
        <p className="mt-1 font-mono text-xs text-muted-foreground">{result.explanation}</p>
      </div>

<CalculatorActionsBar
          onReload={() => { if (typeof window !== 'undefined') window.location.reload(); }}
          onClear={() => { if (typeof window !== 'undefined') window.location.reload(); }}
          clearDisabled={false}
        />
    </div>
  );
}
