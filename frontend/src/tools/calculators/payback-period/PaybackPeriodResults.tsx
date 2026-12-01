'use client';

import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';

interface PaybackPeriodResultsProps {
  hasResult: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function PaybackPeriodResults({
  hasResult,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: PaybackPeriodResultsProps) {
  if (!hasResult) {
    return (
      <p className="text-sm text-muted-foreground">
        Enter an initial investment and cash flows to estimate payback and discounted payback.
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
