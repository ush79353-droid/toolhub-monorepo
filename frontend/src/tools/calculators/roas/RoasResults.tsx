'use client';

import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';

interface RoasResultsProps {
  hasResult: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function RoasResults({
  hasResult,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: RoasResultsProps) {
  if (!hasResult) {
    return (
      <p className="text-sm text-muted-foreground">
        Enter ad spend and ad revenue to calculate ROAS and ad-only ROI.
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
