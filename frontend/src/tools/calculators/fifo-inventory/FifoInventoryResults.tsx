'use client';

import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';

import type { FifoInventoryResult } from './types';

interface FifoInventoryResultsProps {
  result: FifoInventoryResult | null;
  invalid: boolean;
  incomplete: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

/** Compact share actions — revenue/COGS/margin stay in the results section (ADR-023). */
export function FifoInventoryResults({
  result,
  invalid,
  incomplete,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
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

  return (
    <div className="space-y-4">
      <CalculatorActionsBar
        onReload={() => {
          if (typeof window !== 'undefined') window.location.reload();
        }}
        onClear={() => {
          if (typeof window !== 'undefined') window.location.reload();
        }}
        clearDisabled={false}
      />
    </div>
  );
}
