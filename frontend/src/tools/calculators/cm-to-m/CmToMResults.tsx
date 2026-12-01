'use client';

import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';

import * as React from 'react';
import { UNIT_SYMBOLS } from '../centimeter/units';
import { formatLength } from './calculation';
import type { CmToMResult } from './types';

interface CmToMResultsProps {
  result: CmToMResult | null;
  invalid: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function CmToMResults({
  result,
  invalid,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: CmToMResultsProps) {

  if (invalid) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Enter a valid non-negative length in centimeters, meters, or another unit.
      </p>
    );
  }

  if (!result) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Results appear here after you enter a length.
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
          {formatLength(result.centimeters)} cm = {formatLength(result.meters)} m
        </p>
        <p className="mt-1 font-mono text-sm tabular-nums text-accent">
          {formatLength(result.other)} {UNIT_SYMBOLS[result.otherUnit]}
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
