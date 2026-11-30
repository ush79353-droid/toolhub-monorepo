'use client';

import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';

import * as React from 'react';
import { Check, Copy, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface RadiationResultsProps {
  absorbedLines: readonly string[] | null;
  equivalentLines: readonly string[] | null;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function RadiationResults({
  absorbedLines,
  equivalentLines,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: RadiationResultsProps) {
  const empty = absorbedLines == null && equivalentLines == null;

  if (empty) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Enter an absorbed dose (mGy, Gy, rad) or an equivalent dose (µSv, mSv, rem). The two
        categories convert independently.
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
        {absorbedLines ? (
          <div className="mt-3">
            <p className="text-xs font-medium text-muted-foreground">Absorbed dose</p>
            <ul className="mt-1 space-y-1 font-mono text-sm tabular-nums text-accent">
              {absorbedLines.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        ) : null}
        {equivalentLines ? (
          <div className="mt-3">
            <p className="text-xs font-medium text-muted-foreground">Equivalent dose</p>
            <ul className="mt-1 space-y-1 font-mono text-sm tabular-nums text-accent">
              {equivalentLines.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>

      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" className="h-10" onClick={onCopy}>
          {copied ? <Check className="mr-1.5 h-4 w-4" /> : <Copy className="mr-1.5 h-4 w-4" />}
          {copied ? 'Copied' : 'Copy result'}
        </Button>
        <Button type="button" variant="outline" className="h-10" onClick={onShare}>
          {shared ? <Check className="mr-1.5 h-4 w-4" /> : <Share2 className="mr-1.5 h-4 w-4" />}
          {shared ? (canShare ? 'Shared' : 'Copied') : 'Share result'}
        </Button>
      </div>

            <CalculatorActionsBar mode="feedback-only" />
    </div>
  );
}
