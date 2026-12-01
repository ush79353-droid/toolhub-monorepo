'use client';

interface CustomerAcquisitionCostResultsProps {
  hasResult: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

/** Compact share actions — CAC stays inline (ADR-023). */
export function CustomerAcquisitionCostResults({
  hasResult,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: CustomerAcquisitionCostResultsProps) {
  if (!hasResult) {
    return (
      <p className="text-sm text-muted-foreground">
        Enter marketing cost, sales cost, and new customers to see CAC.
      </p>
    );
  }

  return null;
}
