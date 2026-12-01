'use client';

import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';

import type { AbsencePercentageResult } from './types';

interface AbsencePercentageResultsProps {
  result: AbsencePercentageResult | null;
  invalid: boolean;
  incomplete: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

/**
 * Compact actions only — the absenteeism rate is shown in the form's fourth field.
 * ADR-023: do not invent an oversized results dashboard for a four-field calculator.
 */
export function AbsencePercentageResults({
  result,
  invalid,
  incomplete,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: AbsencePercentageResultsProps) {
  if (invalid) {
    return (
      <p className="text-sm text-muted-foreground">
        Fix the highlighted fields to calculate the absenteeism rate.
      </p>
    );
  }

  if (incomplete || !result) {
    return (
      <p className="text-sm text-muted-foreground">
        Enter total employees, workdays, and days absent to see the absenteeism rate.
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
