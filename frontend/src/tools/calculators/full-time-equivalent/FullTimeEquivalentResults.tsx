'use client';

import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';

interface FullTimeEquivalentResultsProps {
  hasResult: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

/** Compact share actions — FTE stays inline (ADR-023). */
export function FullTimeEquivalentResults({
  hasResult,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: FullTimeEquivalentResultsProps) {
  if (!hasResult) {
    return (
      <p className="text-sm text-muted-foreground">
        Enter full-time and part-time employees and hours to see FTE.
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
