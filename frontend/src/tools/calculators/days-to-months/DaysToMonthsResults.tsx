'use client';

import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';

import * as React from 'react';
import { formatDuration } from './calculation';
import type { DaysToMonthsResult } from './types';

interface DaysToMonthsResultsProps {
  result: DaysToMonthsResult | null;
  invalid: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function DaysToMonthsResults({
  result,
  invalid,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: DaysToMonthsResultsProps) {

  if (invalid) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Enter a valid non-negative duration.
      </p>
    );
  }

  if (!result) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Combined hours / minutes / seconds appear here after you enter a duration.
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
          Hours / Minutes / Seconds
        </p>
        <div className="mt-3 grid grid-cols-3 gap-2">
          <div className="rounded-lg border border-border bg-white px-3 py-2 text-center">
            <p className="text-[11px] text-muted-foreground">Hours</p>
            <p className="font-mono text-sm font-semibold tabular-nums text-accent">
              {formatDuration(result.combined.hours)}
            </p>
          </div>
          <div className="rounded-lg border border-border bg-white px-3 py-2 text-center">
            <p className="text-[11px] text-muted-foreground">Minutes</p>
            <p className="font-mono text-sm font-semibold tabular-nums text-accent">
              {formatDuration(result.combined.minutes)}
            </p>
          </div>
          <div className="rounded-lg border border-border bg-white px-3 py-2 text-center">
            <p className="text-[11px] text-muted-foreground">Seconds</p>
            <p className="font-mono text-sm font-semibold tabular-nums text-accent">
              {formatDuration(result.combined.seconds)}
            </p>
          </div>
        </div>
        <p className="mt-3 font-mono text-xs text-muted-foreground">{result.combined.label}</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Hours do not wrap at 24 · months/years are average approximations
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
