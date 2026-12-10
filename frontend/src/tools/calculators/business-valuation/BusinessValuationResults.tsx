'use client';

import type { BusinessValuationResult } from './types';

interface BusinessValuationResultsProps {
  result: BusinessValuationResult | null;
  invalid: boolean;
  incomplete: boolean;
}

/** Status messages when valuation is missing or invalid (ADR-023). */
export function BusinessValuationResults({
  result,
  invalid,
  incomplete,
}: BusinessValuationResultsProps) {
  if (invalid) {
    return (
      <p className="text-sm text-muted-foreground">
        Fix the highlighted fields to estimate the valuation.
      </p>
    );
  }

  if (incomplete || !result) {
    return (
      <p className="text-sm text-muted-foreground">
        Enter the inputs for the selected method to see the estimated value.
      </p>
    );
  }

  return null;
}