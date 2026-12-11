'use client';

import type { TenureResult } from './types';

interface TenureResultsProps {
  result: TenureResult;
  hasErrors: boolean;
}

/** Helper copy only — metrics stay inline (ADR-023). */
export function TenureResults({ result, hasErrors }: TenureResultsProps) {
  const hasResult = Boolean(result.average || result.specific);

  if (hasErrors) {
    return (
      <p className="text-sm text-muted-foreground">
        Fix the highlighted fields to calculate tenure.
      </p>
    );
  }

  if (!hasResult) {
    return (
      <p className="text-sm text-muted-foreground">
        Enter employees and combined service for average tenure, and/or both dates for a
        specific service duration.
      </p>
    );
  }

  return null;
}