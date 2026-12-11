'use client';

import type { HighLowMethodResult } from './types';

interface HighLowMethodResultsProps {
  result: HighLowMethodResult | null;
  invalid: boolean;
  incomplete: boolean;
}

/** Placeholder hints when inputs are incomplete or invalid (ADR-023). */
export function HighLowMethodResults({
  result,
  invalid,
  incomplete,
}: HighLowMethodResultsProps) {
  if (invalid) {
    return (
      <p className="text-sm text-muted-foreground">
        Fix the highlighted fields to separate fixed and variable costs.
      </p>
    );
  }

  if (incomplete || !result) {
    return (
      <p className="text-sm text-muted-foreground">
        Enter high and low costs and volumes, plus units (x), to see results.
      </p>
    );
  }

  return null;
}