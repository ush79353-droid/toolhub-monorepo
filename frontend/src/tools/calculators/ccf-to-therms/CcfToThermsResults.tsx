'use client';

import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';

import * as React from 'react';
import { Check, Copy, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CcfToThermsResultsProps {
  ccf: string | null;
  therms: string | null;
  factor: string | null;
  heating: string | null;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function CcfToThermsResults({
  ccf,
  therms,
  factor,
  heating,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: CcfToThermsResultsProps) {

  if (!ccf || !therms || !factor) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Enter CCF or therms. Conversion uses therms = CCF × factor (default illustrative factor
        1.038).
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
          {therms} therms
        </p>
        <ul className="mt-2 space-y-1 font-mono text-sm tabular-nums text-accent">
          <li>{ccf} CCF</li>
          <li>{factor} therms/CCF</li>
          {heating ? <li>{heating} BTU/ft³</li> : null}
        </ul>
        <p className="mt-3 text-xs text-muted-foreground">
          Therms = CCF × conversion factor · factor depends on gas heating value
        </p>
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
