'use client';

import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';

import type { CpaResult } from './types';

interface CpaResultsProps {
  result: CpaResult | null;
  invalid: boolean;
  incomplete: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

/** Compact share actions — spend/CPA stay inline (ADR-023). */
export function CpaResults({
  result,
  invalid,
  incomplete,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: CpaResultsProps) {
  if (invalid) {
    return (
      <p className="text-sm text-muted-foreground">
        Fix the highlighted fields to calculate ad spend and CPA.
      </p>
    );
  }

  if (incomplete || !result) {
    return (
      <p className="text-sm text-muted-foreground">
        Enter clicks and average CPC to see total ad spend. Add conversions for CPA.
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
