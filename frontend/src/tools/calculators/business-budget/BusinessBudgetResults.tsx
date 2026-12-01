'use client';

import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';

import type { BusinessBudgetResult } from './types';

interface BusinessBudgetResultsProps {
  result: BusinessBudgetResult | null;
  invalid: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

/** Compact share actions — summary totals stay inline (ADR-023). */
export function BusinessBudgetResults({
  result,
  invalid,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: BusinessBudgetResultsProps) {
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
