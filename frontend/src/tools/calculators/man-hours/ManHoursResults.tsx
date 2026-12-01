'use client';

import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';

interface ManHoursResultsProps {
  hasResult: boolean;
  incomplete: boolean;
  invalid: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function ManHoursResults({
  hasResult,
  incomplete,
  invalid,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: ManHoursResultsProps) {
  if (invalid) {
    return (
      <p className="text-sm text-rose-600" role="alert">
        Fix the highlighted fields to see man-hours and cost.
      </p>
    );
  }

  if (!hasResult) {
    return (
      <p className="text-sm text-muted-foreground">
        {incomplete
          ? 'Enter people, hours per person, and hourly pay to calculate.'
          : 'Enter valid inputs to calculate man-hours and cost.'}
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
