'use client';

import { formatLinearInches } from './calculation';
import type { LinearInchesResult } from './types';

interface Props {
  result: LinearInchesResult | null;
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-white px-3 py-2.5">
      <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <p className="mt-0.5 text-lg font-semibold tabular-nums text-accent">
        {value}
      </p>
    </div>
  );
}

export function LinearInchesResults({ result }: Props) {
  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/20 px-4 py-6 text-sm text-muted-foreground"
        role="status"
      >
        Enter length, width, and height to calculate linear inches.
      </div>
    );
  }

  return (
    <div className="space-y-4" aria-live="polite">
      <div className="rounded-2xl border border-border bg-muted/20 p-4">
        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          Linear inches
        </p>
        <p className="mt-1 text-2xl font-semibold text-accent">
          {formatLinearInches(result.totalLinearInches)} in
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          ≈ {formatLinearInches(result.totalLinearCm)} cm total
        </p>
        <p className="mt-2 text-xs text-muted-foreground">{result.vs62Label}</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <Metric
          label="Length"
          value={`${formatLinearInches(result.lengthInches)} in`}
        />
        <Metric
          label="Width"
          value={`${formatLinearInches(result.widthInches)} in`}
        />
        <Metric
          label="Height"
          value={`${formatLinearInches(result.heightInches)} in`}
        />
      </div>

      <p className="text-xs text-muted-foreground">{result.modelNote}</p>
      <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
    </div>
  );
}
