'use client';

import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';

interface ProfitabilityIndexResultsProps {
  hasResult: boolean;
  incomplete: boolean;
  invalid: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function ProfitabilityIndexResults({
  hasResult,
  incomplete,
  invalid,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: ProfitabilityIndexResultsProps) {
  if (invalid) {
    return (
      <p className="text-sm text-rose-600" role="alert">
        Fix the highlighted fields to calculate PI.
      </p>
    );
  }

  if (!hasResult) {
    return (
      <p className="text-sm text-muted-foreground">
        {incomplete
          ? 'Enter initial investment and PV of future cash flow to calculate PI.'
          : 'Enter valid inputs to calculate the profitability index.'}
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
