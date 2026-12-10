'use client';

import type { CagrResult } from './types';

interface CagrResultsProps {
  result: CagrResult | null;
  hasErrors: boolean;
  incomplete: boolean;
}

/** Status hints only — copy/share live on CalculatorActionsBar (ADR-023). */
export function CagrResults({
  result,
  hasErrors,
  incomplete,
}: CagrResultsProps) {
  if (hasErrors) {
    return (
      <p className="text-sm text-muted-foreground">
        Fix the highlighted fields to calculate CAGR.
      </p>
    );
  }

  if (incomplete || !result) {
    return (
      <p className="text-sm text-muted-foreground">
        Enter any three of CAGR, periods, initial value, and final value to solve the fourth.
      </p>
    );
  }

  return null;
}