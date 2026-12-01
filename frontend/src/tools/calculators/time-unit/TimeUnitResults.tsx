'use client';

import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';

import * as React from 'react';
import { TIME_UNIT_DEFS, type TimeUnit } from './types';

interface TimeUnitResultsProps {
  rows: readonly { unit: TimeUnit; value: string }[] | null;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function TimeUnitResults({
  rows,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: TimeUnitResultsProps) {

  if (!rows) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Enter a duration in any field. Average year = 365.25 days; average month = 1/12 of that year.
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
        <ul className="mt-2 space-y-1 font-mono text-sm tabular-nums text-accent">
          {rows.map((row) => (
            <li key={row.unit}>
              {row.value} {TIME_UNIT_DEFS[row.unit].symbol}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-muted-foreground">
          1 average year = 365.25 days · 1 average month = 30.4375 days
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
