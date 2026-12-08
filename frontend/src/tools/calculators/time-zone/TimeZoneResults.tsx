'use client';

import type { TimeZoneResult } from './types';

interface Props {
  result: TimeZoneResult;
}

export function TimeZoneResults({ result }: Props) {
  if (result.status === 'nonexistent') {
    return (
      <div
        className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950"
        role="alert"
      >
        <p className="font-medium">{result.primaryLabel}</p>
        <p className="mt-1 text-xs leading-relaxed">{result.breakdown}</p>
      </div>
    );
  }

  return (
    <div
      className="rounded-xl border border-border bg-brand-softTeal/40 px-4 py-4 sm:px-5"
      aria-live="polite"
    >
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {result.primaryLabel}
      </p>
      <p className="mt-1 text-xl font-semibold tracking-tight text-accent sm:text-2xl">
        {result.primaryValue}
      </p>
      <p className="mt-1 text-xs text-muted-foreground">{result.dayDeltaLabel}</p>

      {result.ambiguousNote ? (
        <p className="mt-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-950">
          {result.ambiguousNote}
        </p>
      ) : null}

      <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-muted-foreground">From</dt>
          <dd className="font-medium text-accent">{result.fromLabel}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">To</dt>
          <dd className="font-medium text-accent">{result.toLabel}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Original date</dt>
          <dd className="font-medium text-accent">{result.sourceDate}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Original time</dt>
          <dd className="font-medium text-accent">
            {result.sourceTime12} ({result.sourceTime})
          </dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Converted date</dt>
          <dd className="font-medium text-accent">{result.convertedLongDate}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Converted time</dt>
          <dd className="font-medium text-accent">
            {result.convertedTime12} ({result.convertedTime})
          </dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Source UTC offset</dt>
          <dd className="font-medium text-accent">
            {result.sourceOffset}
            {result.sourceDst ? ' · DST' : ''}
          </dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Destination UTC offset</dt>
          <dd className="font-medium text-accent">
            {result.convertedOffset}
            {result.convertedDst ? ' · DST' : ''}
          </dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="text-muted-foreground">Time difference</dt>
          <dd className="font-medium text-accent">{result.offsetDiffLabel}</dd>
        </div>
      </dl>
    </div>
  );
}
