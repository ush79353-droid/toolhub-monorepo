'use client';

import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';

import * as React from 'react';
import { Check, Copy, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { WeirdUnitsComparison } from './WeirdUnitsComparison';
import { formatWeird } from './calculation';
import type { WeirdUnitDef } from './types';

interface WeirdUnitsResultsProps {
  sentence: string | null;
  displayAmount: number | null;
  displayUnitLabel: string | null;
  comparisonCount: number | null;
  weird: WeirdUnitDef | null;
  shared: boolean;
  canShare: boolean;
  onShare: () => void;
}

export function WeirdUnitsResults({
  sentence,
  displayAmount,
  displayUnitLabel,
  comparisonCount,
  weird,
  shared,
  canShare,
  onShare,
}: WeirdUnitsResultsProps) {
  const [copied, setCopied] = React.useState(false);

  if (
    !sentence ||
    displayAmount == null ||
    !displayUnitLabel ||
    comparisonCount == null ||
    !weird
  ) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Enter a non-negative measurement to see the equivalent weird-unit comparison.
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
          Equivalent measurement
        </p>
        <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-accent sm:text-xl">
          {formatWeird(displayAmount)}{' '}
          <span className="text-base font-medium sm:text-lg">{displayUnitLabel}</span>
        </p>
        {weird.approximate ? (
          <p className="mt-1 text-xs text-amber-800">Approximate real-world reference.</p>
        ) : null}
      </div>

      <WeirdUnitsComparison weirdCount={comparisonCount} weird={weird} sentence={sentence} />

      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          variant="outline"
          className="h-10"
          onClick={() => {
            void copyTextToClipboard(sentence).then((ok) => {
              if (!ok) return;
              setCopied(true);
              window.setTimeout(() => setCopied(false), 2000);
            });
          }}
        >
          {copied ? <Check className="mr-1.5 h-4 w-4" /> : <Copy className="mr-1.5 h-4 w-4" />}
          {copied ? 'Copied' : 'Copy result'}
        </Button>
        <Button type="button" variant="outline" className="h-10" onClick={onShare} disabled={!canShare}>
          {shared ? <Check className="mr-1.5 h-4 w-4" /> : <Share2 className="mr-1.5 h-4 w-4" />}
          {shared ? 'Shared' : 'Share result'}
        </Button>
      </div>

            <CalculatorActionsBar mode="feedback-only" />
    </div>
  );
}
