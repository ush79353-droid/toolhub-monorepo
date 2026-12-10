'use client';

interface CustomerAcquisitionCostResultsProps {
  hasResult: boolean;
}

/** Placeholder when inputs are incomplete — CAC stays inline (ADR-023). */
export function CustomerAcquisitionCostResults({ hasResult }: CustomerAcquisitionCostResultsProps) {
  if (!hasResult) {
    return (
      <p className="text-sm text-muted-foreground">
        Enter marketing cost, sales cost, and new customers to see CAC.
      </p>
    );
  }

  return null;
}