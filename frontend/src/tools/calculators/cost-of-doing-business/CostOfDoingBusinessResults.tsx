'use client';

import type { CostOfDoingBusinessResult } from './types';

interface CostOfDoingBusinessResultsProps {
  result: CostOfDoingBusinessResult | null;
  invalid: boolean;
  incomplete: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

/** Compact share actions — daily cost stays inline (ADR-023). */
export function CostOfDoingBusinessResults({
  result,
  invalid,
  incomplete,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: CostOfDoingBusinessResultsProps) {
  if (invalid) {
    return (
      <p className="text-sm text-muted-foreground">
        Fix the highlighted fields to calculate cost per billable day.
      </p>
    );
  }

  if (incomplete || !result) {
    return (
      <p className="text-sm text-muted-foreground">
        Enter total annual cost and billable days to see cost of doing business.
      </p>
    );
  }

  return null;
}
