'use client';

import type { CustomerRetentionResult } from './types';

interface CustomerRetentionRateResultsProps {
  result: CustomerRetentionResult | null;
  invalid: boolean;
  incomplete: boolean;
}

/** Status hints when inputs are missing or invalid; rates stay inline in the form (ADR-023). */
export function CustomerRetentionRateResults({
  result,
  invalid,
  incomplete,
}: CustomerRetentionRateResultsProps) {
  if (invalid) {
    return (
      <p className="text-sm text-muted-foreground">
        Fix the highlighted fields to calculate retention and attrition rates.
      </p>
    );
  }

  if (incomplete || !result) {
    return (
      <p className="text-sm text-muted-foreground">
        Enter existing, new, and total customers to see retention and attrition rates.
      </p>
    );
  }

  return null;
}