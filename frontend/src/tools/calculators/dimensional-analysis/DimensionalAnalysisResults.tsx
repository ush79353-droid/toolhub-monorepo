'use client';

import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';

import * as React from 'react';
interface DimensionalAnalysisResultsProps {
  lines: readonly string[] | null;
  placeholder: string;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function DimensionalAnalysisResults({
  lines,
  placeholder,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: DimensionalAnalysisResultsProps) {

  if (lines == null) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        {placeholder}
      </p>
    );
  }

  return (
    <div className="space-y-4">
      <div
        className="rounded-xl border border-border bg-brand-softTeal/40 px-4 py-4 sm:px-5"
        aria-live="polite"
      >
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Result</p>
        <ul className="mt-2 space-y-1.5 text-sm text-accent">
          {lines.map((line) => (
            <li key={line} className="font-mono tabular-nums">
              {line}
            </li>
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
