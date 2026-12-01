'use client';

import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';

import * as React from 'react';
import { formatVolume } from './calculation';
import {
  GALLON_UNIT_LABEL,
  QUART_UNIT_LABEL,
  type QuartsToGallonsResult,
} from './types';

interface QuartsToGallonsResultsProps {
  result: QuartsToGallonsResult | null;
  invalid: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function QuartsToGallonsResults({
  result,
  invalid,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: QuartsToGallonsResultsProps) {

  if (invalid) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Enter a non-negative volume in quarts or gallons to convert.
      </p>
    );
  }

  if (!result) {
    return (
      <div className="space-y-4">
        <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
          Results appear here after you enter a volume.
        </p>
        <CalculatorActionsBar
          onReload={() => { if (typeof window !== 'undefined') window.location.reload(); }}
          onClear={() => { if (typeof window !== 'undefined') window.location.reload(); }}
          clearDisabled={false}
        />
      </div>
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
          {formatVolume(result.quarts)} {QUART_UNIT_LABEL[result.quartUnit]} ={' '}
          {formatVolume(result.gallons)} {GALLON_UNIT_LABEL[result.gallonUnit]}
        </p>
        <p className="mt-2 font-mono text-xs text-muted-foreground">{result.explanation}</p>
        <p className="mt-1 font-mono text-xs text-muted-foreground">
          Also ≈ {formatVolume(result.extras.usCup)} US cups · {formatVolume(result.liters)} L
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

