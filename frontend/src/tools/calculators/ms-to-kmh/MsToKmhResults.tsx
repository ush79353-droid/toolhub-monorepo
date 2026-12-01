'use client';

import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';

import * as React from 'react';
import { SPEED_UNIT_DEFS, type ExtraSpeedUnit, type MainSpeedUnit } from './types';

interface MsToKmhResultsProps {
  mainRows: readonly { unit: MainSpeedUnit; value: string }[] | null;
  extraRows: readonly { unit: ExtraSpeedUnit; value: string }[] | null;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function MsToKmhResults({
  mainRows,
  extraRows,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: MsToKmhResultsProps) {

  if (!mainRows) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Enter a speed in any unit. Conversions use meters per second internally.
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
          {mainRows.map((row) => (
            <li key={row.unit}>
              {row.value} {SPEED_UNIT_DEFS[row.unit].symbol}
            </li>
          ))}
        </ul>
        {extraRows && extraRows.length > 0 ? (
          <ul className="mt-3 space-y-1 border-t border-border/60 pt-3 font-mono text-xs tabular-nums text-accent">
            {extraRows.map((row) => (
              <li key={row.unit}>
                {SPEED_UNIT_DEFS[row.unit].label}: {row.value} {SPEED_UNIT_DEFS[row.unit].symbol}
              </li>
            ))}
          </ul>
        ) : null}
        <p className="mt-3 text-xs text-muted-foreground">1 m/s = 3.6 km/h exactly</p>
      </div>

<CalculatorActionsBar
          onReload={() => { if (typeof window !== 'undefined') window.location.reload(); }}
          onClear={() => { if (typeof window !== 'undefined') window.location.reload(); }}
          clearDisabled={false}
        />
    </div>
  );
}
