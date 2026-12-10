'use client';

import type { ChurnRateResult } from './types';

interface ChurnRateResultsProps {
  result: ChurnRateResult | null;
  invalid: boolean;
  incomplete: boolean;
}

/** Status hints when inputs are missing or invalid; metrics stay inline in the form (ADR-023). */
export function ChurnRateResults({
  result,
  invalid,
  incomplete,
}: ChurnRateResultsProps) {
  if (invalid) {
    return (
      <p className="text-sm text-muted-foreground">
        Fix the highlighted fields to calculate churn rate and lifetime.
      </p>
    );
  }

  if (incomplete || !result) {
    return (
      <p className="text-sm text-muted-foreground">
        Enter starting customers and customers lost to see churn rate and lifetime.
      </p>
    );
  }

  return null;
}