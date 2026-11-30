'use client';

import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';

import * as React from 'react';
import { Check, Copy, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MODE_META, type ConversionMode } from './types';

interface DbmToWattsResultsProps {
  mode: ConversionMode;
  inputDisplay: string | null;
  outputDisplay: string | null;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function DbmToWattsResults({
  mode,
  inputDisplay,
  outputDisplay,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: DbmToWattsResultsProps) {
  const meta = MODE_META[mode];

  if (inputDisplay == null || outputDisplay == null) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Select a conversion type and enter a power value. Results update instantly.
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
        <p className="mt-2 font-mono text-lg font-semibold tabular-nums text-accent">
          {outputDisplay} {meta.outputUnit}
        </p>
        <p className="mt-1 font-mono text-sm tabular-nums text-accent">
          from {inputDisplay} {meta.inputUnit}
        </p>
        <p className="mt-3 text-xs text-muted-foreground">{meta.formulaShare}</p>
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
