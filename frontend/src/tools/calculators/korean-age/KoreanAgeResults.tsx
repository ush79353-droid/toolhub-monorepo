'use client';

import type { KoreanAgeResult } from './types';

interface Props {
  result: KoreanAgeResult | null;
}

export function KoreanAgeResults({ result }: Props) {
  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/20 px-4 py-6 text-sm text-muted-foreground"
        role="status"
      >
        Enter your birth year or current international age to see traditional
        Korean age.
      </div>
    );
  }

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-2xl border border-border bg-muted/20 p-4">
        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          Traditional Korean age
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
          {result.primaryLabel}
        </p>
        {result.formulaLine ? (
          <p className="mt-1 font-mono text-sm text-muted-foreground">
            {result.formulaLine}
          </p>
        ) : null}
      </div>
      <p className="text-xs text-muted-foreground">{result.modelNote}</p>
      <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
    </div>
  );
}
