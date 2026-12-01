'use client';

import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';

import * as React from 'react';
import { Check, Copy, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CgsSystemResultsProps {
  quantityLabel: string;
  siLine: string | null;
  cgsLine: string | null;
  formula: string;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function CgsSystemResults({
  quantityLabel,
  siLine,
  cgsLine,
  formula,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: CgsSystemResultsProps) {

  if (!siLine || !cgsLine) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Enter an SI or CGS value for {quantityLabel}. Conversion uses {formula}.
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
          {quantityLabel}
        </p>
        <ul className="mt-2 space-y-1 font-mono text-sm tabular-nums text-accent">
          <li>SI: {siLine}</li>
          <li>CGS: {cgsLine}</li>
        </ul>
        <p className="mt-3 text-xs text-muted-foreground">{formula}</p>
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
