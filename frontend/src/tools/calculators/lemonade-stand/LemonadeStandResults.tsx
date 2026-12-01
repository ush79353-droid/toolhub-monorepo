'use client';

import type { LemonadeStandResult } from './types';

interface LemonadeStandResultsProps {
  result: LemonadeStandResult | null;
  invalid: boolean;
  incomplete: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function LemonadeStandResults({
  result,
  invalid,
  incomplete,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: LemonadeStandResultsProps) {
  if (invalid) {
    return (
      <p className="text-sm text-muted-foreground">
        Fix the highlighted fields to calculate lemonade stand profit.
      </p>
    );
  }

  if (incomplete || !result) {
    return (
      <p className="text-sm text-muted-foreground">
        Enter servings, cup and ingredient costs, and a selling price to see profit.
      </p>
    );
  }

  return null;
}
