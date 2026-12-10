'use client';

import type { BusinessBudgetResult } from './types';

interface BusinessBudgetResultsProps {
  result: BusinessBudgetResult | null;
  invalid: boolean;
}

/** Placeholder when there is no inline totals panel (ADR-023). */
export function BusinessBudgetResults({ result, invalid }: BusinessBudgetResultsProps) {
  if (invalid) {
    return (
      <p className="text-sm text-muted-foreground">
        Fix the highlighted fields to update the budget summary.
      </p>
    );
  }

  if (!result) {
    return (
      <p className="text-sm text-muted-foreground">
        Enter income and expenses to see totals and budget balance.
      </p>
    );
  }

  return null;
}