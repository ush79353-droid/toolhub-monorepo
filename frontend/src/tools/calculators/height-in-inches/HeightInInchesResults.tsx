'use client';

import { formatLength } from './calculation';
import type { HeightInInchesResult } from './types';

interface HeightInInchesResultsProps {
  result: HeightInInchesResult | null;
  invalid: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function HeightInInchesResults({
  result,
  invalid,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: HeightInInchesResultsProps) {
  if (invalid) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Enter a non-negative height to convert.
      </p>
    );
  }

  if (!result) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Results appear here after you enter a height.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-border bg-brand-softTeal/40 px-4 py-4 sm:px-5">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Height in inches
        </p>
        <p className="mt-1 text-2xl font-bold tabular-nums tracking-tight text-accent sm:text-3xl">
          {formatLength(result.totalInches)} in
        </p>
        <p className="mt-2 text-sm tabular-nums text-accent">
          {formatLength(result.feet)} ft {formatLength(result.inches)} in
        </p>
        <p className="mt-1 text-sm tabular-nums text-muted-foreground">
          {formatLength(result.centimeters)} cm · {formatLength(result.meters)} m
        </p>
        <pre className="mt-3 whitespace-pre-wrap font-sans text-xs leading-relaxed text-muted-foreground">
          {result.explanation}
        </pre>
      </div>

</div>
  );
}
