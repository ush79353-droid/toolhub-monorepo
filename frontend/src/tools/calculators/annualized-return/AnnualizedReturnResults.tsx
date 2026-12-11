'use client';

import type { AnnualizedReturnResult } from './types';

interface AnnualizedReturnResultsProps {
  result: AnnualizedReturnResult | null;
  hasErrors: boolean;
  incomplete: boolean;
}

/** Status copy only — annualized % stays inline on the form (ADR-023). */
export function AnnualizedReturnResults({
  result,
  hasErrors,
  incomplete,
}: AnnualizedReturnResultsProps) {
  if (hasErrors) {
    return (
      <p className="text-sm text-muted-foreground">
        Fix the highlighted fields to calculate annualized return.
      </p>
    );
  }

  if (incomplete || !result) {
    return (
      <p className="text-sm text-muted-foreground">
        Enter the fields for your selected method to see annualized return.
      </p>
    );
  }

  return null;
}
