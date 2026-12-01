'use client';

import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';

import * as React from 'react';
import { formatAngleValue } from './calculation';
import type { DegreesToSecondsResult } from './types';

interface DegreesToSecondsResultsProps {
  result: DegreesToSecondsResult | null;
  invalid: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function DegreesToSecondsResults({
  result,
  invalid,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: DegreesToSecondsResultsProps) {

  if (invalid) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Enter a valid finite angle in degrees, arcseconds, or another unit.
      </p>
    );
  }

  if (!result) {
    return (
      <div className="space-y-4">
        <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
          Results appear here after you enter an angle. Fields start empty.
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
          Conversion
        </p>
        <p className="mt-1 text-2xl font-bold tabular-nums tracking-tight text-accent sm:text-3xl">
          {formatAngleValue(result.degrees)}° = {formatAngleValue(result.arcseconds)}″
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          {result.source === 'degrees'
            ? 'Arcseconds = degrees × 3600'
            : result.source === 'arcseconds'
              ? 'Degrees = arcseconds ÷ 3600'
              : 'Converted through degrees as the common base'}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Arcseconds measure angles, not clock time.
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

