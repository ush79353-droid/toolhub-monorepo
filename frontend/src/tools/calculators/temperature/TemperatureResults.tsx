'use client';

import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';

import * as React from 'react';
interface TemperatureResultsProps {
  summaryLines: readonly string[] | null;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function TemperatureResults({
  summaryLines,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: TemperatureResultsProps) {

  if (!summaryLines) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Enter a temperature in Celsius, Fahrenheit, or Kelvin. Expand More temperature scales for
        Rankine, Réaumur, Rømer, Delisle, and Newton.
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
          {summaryLines.map((line) => (
            <li key={line}>{line}</li>
          ))}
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
