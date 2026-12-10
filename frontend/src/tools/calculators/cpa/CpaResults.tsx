'use client';

import type { CpaResult } from './types';

interface CpaResultsProps {
  result: CpaResult | null;
  invalid: boolean;
  incomplete: boolean;
}

/** Compact helper messages — spend/CPA display inline in the form (ADR-023). */
export function CpaResults({ result, invalid, incomplete }: CpaResultsProps) {
  if (invalid) {
    return (
      <p className="text-sm text-muted-foreground">
        Fix the highlighted fields to calculate ad spend and CPA.
      </p>
    );
  }

  if (incomplete || !result) {
    return (
      <p className="text-sm text-muted-foreground">
        Enter clicks and average CPC to see total ad spend. Add conversions for CPA.
      </p>
    );
  }

  return null;
}