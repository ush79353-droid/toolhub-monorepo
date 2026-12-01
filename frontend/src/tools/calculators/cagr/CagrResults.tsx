'use client';

import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';

import type { CagrResult } from './types';

interface CagrResultsProps {
  result: CagrResult | null;
  hasErrors: boolean;
  incomplete: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

/** Share/copy actions only — CAGR fields stay inline (ADR-023). */
export function CagrResults({
  result,
  hasErrors,
  incomplete,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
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
