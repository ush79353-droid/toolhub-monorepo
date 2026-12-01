'use client';

import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';

import * as React from 'react';
import { Check, Copy, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { FieldUnit, KiloUnit } from './types';

interface KbToMbResultsProps {
  values: Record<FieldUnit, string> | null;
  kiloUnit: KiloUnit;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function KbToMbResults({
  values,
  kiloUnit,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: KbToMbResultsProps) {

  if (!values) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Enter a non-negative value in kilobytes, mebibytes, or megabytes to begin.
      </p>
    );
  }

  const kiloLabel = kiloUnit === 'kB' ? 'kB' : 'KiB';

  return (
    <div className="space-y-4">
      <div
        className="rounded-xl border border-border bg-brand-softTeal/40 px-4 py-4 sm:px-5"
        aria-live="polite"
      >
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Conversion summary
        </p>
        <ul className="mt-3 space-y-1.5 font-mono text-sm tabular-nums text-accent">
          <li className="break-all">
            {values.kilo} {kiloLabel}
          </li>
          <li className="break-all">
            = {values.MB} MB (SI)
          </li>
          <li className="break-all">
            = {values.MiB} MiB (IEC binary)
          </li>
        </ul>
        <p className="mt-3 text-xs text-muted-foreground">
          Bytes are the shared reference. SI uses powers of 1000; IEC uses powers of 1024.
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
