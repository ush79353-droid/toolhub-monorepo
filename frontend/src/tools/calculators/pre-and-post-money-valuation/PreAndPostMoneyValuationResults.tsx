'use client';

import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';

interface PreAndPostMoneyValuationResultsProps {
  hasResult: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function PreAndPostMoneyValuationResults({
  hasResult,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: PreAndPostMoneyValuationResultsProps) {
  if (!hasResult) {
    return (
      <p className="text-sm text-muted-foreground">
        Enter any two related values. Blank fields fill automatically without overwriting what you
        typed.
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
