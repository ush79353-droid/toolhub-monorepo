'use client';

import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';

import * as React from 'react';
import { formatMoneyDisplay } from './calculation';
import { GALLON_SYSTEM_LABELS, type PricePerLiterToGallonResult } from './types';

interface PricePerLiterToGallonResultsProps {
  result: PricePerLiterToGallonResult | null;
  invalid: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function PricePerLiterToGallonResults({
  result,
  invalid,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: PricePerLiterToGallonResultsProps) {

  if (invalid) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Enter a valid non-negative price in either field to convert.
      </p>
    );
  }

  if (!result) {
    return (
      <div className="space-y-4">
        <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
          Results appear here after you enter a price. Fields start empty.
        </p>
        <CalculatorActionsBar
          onReload={() => { if (typeof window !== 'undefined') window.location.reload(); }}
          onClear={() => { if (typeof window !== 'undefined') window.location.reload(); }}
          clearDisabled={false}
        />
      </div>
    );
  }

  const gallonLabel = GALLON_SYSTEM_LABELS[result.gallonSystem];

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
          {formatMoneyDisplay(result.pricePerLiter, result.currency)}/L ={' '}
          {formatMoneyDisplay(result.pricePerGallon, result.currency)}/{gallonLabel}
        </p>
        <p className="mt-2 font-mono text-xs text-muted-foreground">{result.explanation}</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Factor: 1 {gallonLabel} = {result.litersPerGallon} L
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

