'use client';

import * as React from 'react';
import { Check, Copy, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatAngleValue } from './calculation';
import type { DegreesToMinutesResult } from './types';

interface DegreesToMinutesResultsProps {
  result: DegreesToMinutesResult | null;
  invalid: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function DegreesToMinutesResults({
  result,
  invalid,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: DegreesToMinutesResultsProps) {
  if (invalid) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Enter a valid finite angle in degrees or arcminutes.
      </p>
    );
  }

  if (!result) {
    return (
      <div className="space-y-4">
        <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
          Results appear here after you enter an angle. Fields start empty.
        </p>
        <CalculatorActionsBar mode="feedback-only" />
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
          Conversion
        </p>
        <p className="mt-1 text-2xl font-bold tabular-nums tracking-tight text-accent sm:text-3xl">
          {formatAngleValue(result.degrees)}° = {formatAngleValue(result.arcminutes)}′
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          {result.source === 'degrees'
            ? 'Arcminutes = degrees × 60'
            : 'Degrees = arcminutes ÷ 60'}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Arcminutes measure angles, not clock time.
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
