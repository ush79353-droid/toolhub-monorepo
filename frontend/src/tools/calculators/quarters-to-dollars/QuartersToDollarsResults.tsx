'use client';

import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';

import * as React from 'react';
import { Check, Copy, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { QuarterBreakdown } from './calculation';
import { formatCount, formatDollarsCurrency } from './calculation';

interface QuartersToDollarsResultsProps {
  breakdown: QuarterBreakdown | null;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function QuartersToDollarsResults({
  breakdown,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: QuartersToDollarsResultsProps) {

  if (breakdown == null) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Enter quarters or dollars. Conversion uses 1 quarter = $0.25 (4 quarters = $1).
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
          {formatDollarsCurrency(breakdown.cents)}
        </p>
        <p className="mt-1 font-mono text-sm tabular-nums text-accent">
          {breakdown.exact
            ? `${breakdown.quartersDisplay} quarter${breakdown.quartersDisplay === '1' ? '' : 's'}`
            : `${breakdown.quartersDisplay} quarter-equivalents`}
        </p>
        <p className="mt-3 text-xs text-muted-foreground">
          Value in cents: {formatCount(breakdown.cents)}¢
        </p>
        {breakdown.exact ? (
          <p className="mt-1 text-xs text-muted-foreground">
            Conversion: {breakdown.quartersDisplay} × $0.25 ={' '}
            {formatDollarsCurrency(breakdown.cents)}
          </p>
        ) : (
          <div className="mt-2 space-y-1 text-xs text-muted-foreground">
            <p>
              This amount is equivalent to {breakdown.quartersDisplay} quarters. Whole quarters
              alone cannot make this exact amount.
            </p>
            <p>
              Whole quarters: {formatCount(breakdown.wholeQuarters)} · Remaining:{' '}
              {formatDollarsCurrency(breakdown.remainderCents)}
            </p>
          </div>
        )}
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
