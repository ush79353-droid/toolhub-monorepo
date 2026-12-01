'use client';

import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';

import * as React from 'react';
interface MinutesToHoursResultsProps {
  hours: string | null;
  minutes: string | null;
  seconds: string | null;
  time: string | null;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function MinutesToHoursResults({
  hours,
  minutes,
  seconds,
  time,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: MinutesToHoursResultsProps) {

  if (!hours || !minutes || !seconds || !time) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Enter hours, minutes, seconds, or an HH:MM:SS duration to convert.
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
        <ul className="mt-3 space-y-1.5 font-mono text-sm tabular-nums text-accent">
          <li className="break-all">{hours} hrs</li>
          <li className="break-all">= {minutes} min</li>
          <li className="break-all">= {seconds} sec</li>
          <li className="break-all">= {time}</li>
        </ul>
        <p className="mt-3 text-xs text-muted-foreground">Hours = Minutes ÷ 60 · 1 hour = 3600 seconds</p>
      </div>

<CalculatorActionsBar
          onReload={() => { if (typeof window !== 'undefined') window.location.reload(); }}
          onClear={() => { if (typeof window !== 'undefined') window.location.reload(); }}
          clearDisabled={false}
        />
    </div>
  );
}
