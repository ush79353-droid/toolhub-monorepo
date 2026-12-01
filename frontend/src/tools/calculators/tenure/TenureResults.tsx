'use client';

import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';

import type { TenureResult } from './types';

interface TenureResultsProps {
  result: TenureResult;
  hasErrors: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

/** Share/copy actions only — metrics stay inline (ADR-023). */
export function TenureResults({
  result,
  hasErrors,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: TenureResultsProps) {
  const hasResult = Boolean(result.average || result.specific);

  if (hasErrors) {
    return (
      <p className="text-sm text-muted-foreground">
        Fix the highlighted fields to calculate tenure.
      </p>
    );
  }

  if (!hasResult) {
    return (
      <p className="text-sm text-muted-foreground">
        Enter employees and combined service for average tenure, and/or both dates for a
        specific service duration.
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
