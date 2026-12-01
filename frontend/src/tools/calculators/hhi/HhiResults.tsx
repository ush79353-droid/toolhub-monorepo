'use client';

import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';

interface HhiResultsProps {
  hasResult: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

/** Compact share actions — HHI stays inline (ADR-023). */
export function HhiResults({
  hasResult,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: HhiResultsProps) {
  if (!hasResult) {
    return (
      <p className="text-sm text-muted-foreground">
        Enter one or more firm market shares to see the HHI.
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
