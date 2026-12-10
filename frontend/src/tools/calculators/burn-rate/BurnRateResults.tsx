'use client';

import type { BurnRateResult } from './types';

interface BurnRateResultsProps {
  result: BurnRateResult | null;
  invalid: boolean;
  incomplete: boolean;
}

/** Prompts when inputs are missing or invalid (results live in the form). */
export function BurnRateResults({ result, invalid, incomplete }: BurnRateResultsProps) {
  if (invalid) {
    return (
      <p className="text-sm text-muted-foreground">
        Fix the highlighted fields to calculate burn rate and cash runway.
      </p>
    );
  }

  if (incomplete || !result) {
    return (
      <p className="text-sm text-muted-foreground">
        Enter initial balance, final balance, and duration to see burn rate and runway.
      </p>
    );
  }

  return null;
}