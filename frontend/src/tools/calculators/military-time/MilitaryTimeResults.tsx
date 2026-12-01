'use client';

import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';

import * as React from 'react';
import type { ConversionDirection, MilitaryTimeResult } from './types';

interface MilitaryTimeResultsProps {
  result: MilitaryTimeResult | null;
  direction: ConversionDirection;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function MilitaryTimeResults({
  result,
  direction,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: MilitaryTimeResultsProps) {

  if (!result) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Enter a valid time to convert between military notation and 12-hour time.
      </p>
    );
  }

  const outputLabel =
    direction === 'military-to-standard' ? 'Converted standard time' : 'Military time';
  const outputValue = direction === 'military-to-standard' ? result.standard : result.military;

  return (
    <div className="space-y-4">
      <div
        className="rounded-xl border border-border bg-brand-softTeal/40 px-4 py-4 sm:px-5"
        aria-live="polite"
      >
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {outputLabel}
        </p>
        <p className="mt-2 font-mono text-2xl font-semibold tabular-nums text-accent">
          {outputValue}
        </p>
        <ul className="mt-3 space-y-1 text-sm text-accent">
          <li>
            Military time:{' '}
            <span className="font-mono tabular-nums">{result.military}</span>
          </li>
          <li>
            Standard time:{' '}
            <span className="font-mono tabular-nums">{result.standard}</span>
          </li>
          <li>
            24-hour time:{' '}
            <span className="font-mono tabular-nums">{result.twentyFour}</span>
          </li>
        </ul>
      </div>

<CalculatorActionsBar
          onReload={() => { if (typeof window !== 'undefined') window.location.reload(); }}
          onClear={() => { if (typeof window !== 'undefined') window.location.reload(); }}
          clearDisabled={false}
        />
    </div>
  );
}
