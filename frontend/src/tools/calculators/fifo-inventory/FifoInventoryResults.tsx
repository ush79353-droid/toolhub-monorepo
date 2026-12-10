'use client';

import type { FifoInventoryResult } from './types';

interface FifoInventoryResultsProps {
  result: FifoInventoryResult | null;
  invalid: boolean;
  incomplete: boolean;
}

export function FifoInventoryResults({
  result,
  invalid,
  incomplete,
}: FifoInventoryResultsProps) {
  if (invalid) {
    return (
      <p className="text-sm text-muted-foreground">
        Fix the highlighted fields to calculate FIFO revenue and margin.
      </p>
    );
  }

  if (incomplete || !result) {
    return (
      <p className="text-sm text-muted-foreground">
        Enter purchase batches, units sold, and selling price to see FIFO results.
      </p>
    );
  }

  return null;
}