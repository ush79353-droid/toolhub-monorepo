'use client';

import type { BuildVsBuyResult } from './types';

interface BuildVsBuyResultsProps {
  result: BuildVsBuyResult | null;
  invalid: boolean;
  incomplete: boolean;
}

/** Placeholder hints when inputs are missing or invalid — metrics stay inline in the form (ADR-023). */
export function BuildVsBuyResults({ result, invalid, incomplete }: BuildVsBuyResultsProps) {
  if (invalid) {
    return (
      <p className="text-sm text-muted-foreground">
        Fix the highlighted fields to compare build vs buy.
      </p>
    );
  }

  if (incomplete || !result) {
    return (
      <p className="text-sm text-muted-foreground">
        Enter buy cost, build time, and salary to see savings and payback.
      </p>
    );
  }

  return null;
}