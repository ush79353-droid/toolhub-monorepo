'use client';

import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';

interface OnlineMarketingConversionResultsProps {
  hasResult: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function OnlineMarketingConversionResults({
  hasResult,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: OnlineMarketingConversionResultsProps) {
  if (!hasResult) {
    return (
      <p className="text-sm text-muted-foreground">
        Enter funnel, cost, or revenue values to fill related marketing metrics.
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
