'use client';

import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';

import * as React from 'react';
import { Check, Copy, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatDuration } from './calculation';
import type { DayConverterResult } from './types';

interface DayConverterResultsProps {
  result: DayConverterResult | null;
  invalid: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function DayConverterResults({
  result,
  invalid,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: DayConverterResultsProps) {

  if (invalid) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Enter a valid non-negative duration.
      </p>
    );
  }

  if (!result) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Combined hours / minutes / seconds appear here after you enter a duration.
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
          Hours / Minutes / Seconds
        </p>
        <div className="mt-3 grid grid-cols-3 gap-2">
          <div className="rounded-lg border border-border bg-white px-3 py-2 text-center">
            <p className="text-[11px] text-muted-foreground">Hours</p>
            <p className="font-mono text-sm font-semibold tabular-nums text-accent">
              {formatDuration(result.combined.hours)}
            </p>
          </div>
          <div className="rounded-lg border border-border bg-white px-3 py-2 text-center">
            <p className="text-[11px] text-muted-foreground">Minutes</p>
            <p className="font-mono text-sm font-semibold tabular-nums text-accent">
              {formatDuration(result.combined.minutes)}
            </p>
          </div>
          <div className="rounded-lg border border-border bg-white px-3 py-2 text-center">
            <p className="text-[11px] text-muted-foreground">Seconds</p>
            <p className="font-mono text-sm font-semibold tabular-nums text-accent">
              {formatDuration(result.combined.seconds)}
            </p>
          </div>
        </div>
        <p className="mt-3 font-mono text-xs text-muted-foreground">{result.combined.label}</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Hours do not wrap at 24 · years/months are average approximations
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" className="h-10" onClick={onCopy}>
          {copied ? <Check className="mr-1.5 h-4 w-4" /> : <Copy className="mr-1.5 h-4 w-4" />}
          {copied ? 'Copied' : 'Copy result'}
        </Button>
        <Button
          type="button"
          variant="outline"
          className="h-10"
          onClick={onShare}
          disabled={!canShare}
        >
          {shared ? <Check className="mr-1.5 h-4 w-4" /> : <Share2 className="mr-1.5 h-4 w-4" />}
          {shared ? 'Shared' : 'Share result'}
        </Button>
      </div>

            <CalculatorActionsBar mode="feedback-only" />
    </div>
  );
}
