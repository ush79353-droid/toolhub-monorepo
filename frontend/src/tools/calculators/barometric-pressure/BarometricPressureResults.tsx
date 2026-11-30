'use client';

import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';

import * as React from 'react';
import { Check, Copy, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatPressure } from './calculation';
import { PRESSURE_UNIT_BY_ID, type BarometricPressureResult } from './types';

interface BarometricPressureResultsProps {
  result: BarometricPressureResult | null;
  invalid: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function BarometricPressureResults({
  result,
  invalid,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: BarometricPressureResultsProps) {

  if (invalid) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Enter a valid pressure in any field to convert. Absolute atmospheric pressure cannot be
        negative.
      </p>
    );
  }

  if (!result) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Results appear here after you enter a barometric pressure.
      </p>
    );
  }

  const primary = result.values.map((value, index) => {
    const symbol = PRESSURE_UNIT_BY_ID[result.units[index]!].symbol;
    return `${formatPressure(value)} ${symbol}`;
  });

  return (
    <div className="space-y-4">
      <div
        className="rounded-xl border border-border bg-brand-softTeal/40 px-4 py-4 sm:px-5"
        aria-live="polite"
      >
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Barometric conversion
        </p>
        <p className="mt-1 text-xl font-bold tabular-nums tracking-tight text-accent sm:text-2xl">
          {primary.join(' · ')}
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          Canonical: {formatPressure(result.pascals)} Pa
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
 1 atm = 101,325 Pa = 1.01325 bar. Unit conversion only; not gauge↔absolute.
        </p>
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
