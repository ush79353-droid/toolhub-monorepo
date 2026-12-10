'use client';

import type { BradfordFactorResult } from './types';

interface BradfordFactorResultsProps {
  result: BradfordFactorResult | null;
  invalid: boolean;
  incomplete: boolean;
}

/** Status hints when inputs are invalid or incomplete — B is shown inline in the form (ADR-023). */
export function BradfordFactorResults({
  result,
  invalid,
  incomplete,
}: BradfordFactorResultsProps) {
  if (invalid) {
    return (
      <p className="text-sm text-muted-foreground">
        Fix the highlighted fields to calculate the Bradford factor.
      </p>
    );
  }

  if (incomplete || !result) {
    return (
      <p className="text-sm text-muted-foreground">
        Enter times absent and days absent to see the Bradford factor.
      </p>
    );
  }

  return null;
}