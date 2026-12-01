'use client';

import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';

import type { AnnualizedReturnResult } from './types';

interface AnnualizedReturnResultsProps {
  result: AnnualizedReturnResult | null;
  hasErrors: boolean;
  incomplete: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

/** Share/copy actions only — annualized % stays inline (ADR-023). */
export function AnnualizedReturnResults({
  result,
  hasErrors,
  incomplete,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: AnnualizedReturnResultsProps) {
  if (hasErrors) {
    return (
      <p className="text-sm text-muted-foreground">
        Fix the highlighted fields to calculate annualized return.
      </p>
    );
  }

  if (incomplete || !result) {
    return (
      <p className="text-sm text-muted-foreground">
        Enter the fields for your selected method to see annualized return.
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
