'use client';

import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';

import * as React from 'react';
import { Check, Copy, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { ConversionDirection, MilitaryTimeResult } from './types';

interface MilitaryTimeResultsProps {
  result: MilitaryTimeResult | null;
  direction: ConversionDirection;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function MilitaryTimeResults({
  result,
  direction,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: MilitaryTimeResultsProps) {

  if (!result) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Enter a valid time to convert between military notation and 12-hour time.
      </p>
    );
  }

  const outputLabel =
    direction === 'military-to-standard' ? 'Converted standard time' : 'Military time';
  const outputValue = direction === 'military-to-standard' ? result.standard : result.military;

  return (
    <div className="space-y-4">
      <div
        className="rounded-xl border border-border bg-brand-softTeal/40 px-4 py-4 sm:px-5"
        aria-live="polite"
      >
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {outputLabel}
        </p>
        <p className="mt-2 font-mono text-2xl font-semibold tabular-nums text-accent">
          {outputValue}
        </p>
        <ul className="mt-3 space-y-1 text-sm text-accent">
          <li>
            Military time:{' '}
            <span className="font-mono tabular-nums">{result.military}</span>
          </li>
          <li>
            Standard time:{' '}
            <span className="font-mono tabular-nums">{result.standard}</span>
          </li>
          <li>
            24-hour time:{' '}
            <span className="font-mono tabular-nums">{result.twentyFour}</span>
          </li>
        </ul>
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
