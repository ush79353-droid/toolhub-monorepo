'use client';

import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';

import * as React from 'react';
interface MlToTspResultsProps {
  summaryLines: readonly string[] | null;
  invalid: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function MlToTspResults({
  summaryLines,
  invalid,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: MlToTspResultsProps) {

  if (invalid) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
 Enter a non-negative finite volume. US teaspoons are not exactly 5 mL; check the selected
        teaspoon standard.
      </p>
    );
  }

  if (!summaryLines) {
    return (
      <div className="space-y-4">
        <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
          Results appear after you enter milliliters or teaspoons. Fields start empty.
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
        <ul className="mt-2 space-y-1 font-mono text-sm tabular-nums text-accent sm:text-[15px]">
          {summaryLines.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-muted-foreground">
          US, metric, and Imperial teaspoons are different sizes.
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

