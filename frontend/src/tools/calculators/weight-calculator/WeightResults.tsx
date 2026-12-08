'use client';

import type { WeightResult } from './types';

interface Props {
  result: WeightResult;
}

export function WeightResults({ result }: Props) {
  return (
    <div
      className="rounded-xl border border-border bg-muted/25 p-4"
      aria-live="polite"
    >
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {result.primaryLabel}
      </p>
      <p className="mt-1 text-2xl font-semibold tracking-tight text-accent sm:text-[1.75rem]">
        {result.primaryValue}
      </p>
      <p className="mt-2 text-sm text-muted-foreground">
        {result.inputValue} {result.fromLabel} = {result.outputFormatted}{' '}
        {result.toLabel}
      </p>

      <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-muted-foreground">Original value</dt>
          <dd className="font-medium text-accent">{result.inputValue}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">From</dt>
          <dd className="font-medium text-accent">{result.fromLabel}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">To</dt>
          <dd className="font-medium text-accent">{result.toLabel}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Conversion factor</dt>
          <dd className="font-medium text-accent">{result.factorFormatted}</dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="text-muted-foreground">Formula</dt>
          <dd className="font-mono text-xs font-medium text-accent">
            {result.formula}
          </dd>
        </div>
      </dl>
    </div>
  );
}
