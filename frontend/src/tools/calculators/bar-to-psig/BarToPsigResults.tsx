'use client';

import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';

import * as React from 'react';
import { Check, Copy, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatPressure } from './calculation';
import type { BarToPsigResult } from './types';

interface BarToPsigResultsProps {
  result: BarToPsigResult | null;
  invalid: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function BarToPsigResults({
  result,
  invalid,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: BarToPsigResultsProps) {

  if (invalid) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Enter a valid pressure. Absolute bar and atmospheric pressure cannot be negative; gauge and
        PSIG may be negative for vacuum, but absolute pressure must stay non-negative.
      </p>
    );
  }

  if (!result) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Results appear here after you enter a pressure.
      </p>
    );
  }

  const barLabel = result.reference === 'absolute' ? 'bar(a)' : 'bar(g)';

  return (
    <div className="space-y-4">
      <div
        className="rounded-xl border border-border bg-brand-softTeal/40 px-4 py-4 sm:px-5"
        aria-live="polite"
      >
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Conversion result
        </p>
        <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-accent sm:text-xl">
          {formatPressure(result.bar)} {barLabel} = {formatPressure(result.psig)} PSIG
        </p>
        {result.reference === 'absolute' ? (
          <p className="mt-2 text-sm text-muted-foreground">
            Atmospheric pressure: {formatPressure(result.atmosphericBar)} bar
          </p>
        ) : null}
        <p className="mt-2 font-mono text-xs text-muted-foreground">{result.explanation}</p>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" className="h-10" onClick={onCopy}>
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
