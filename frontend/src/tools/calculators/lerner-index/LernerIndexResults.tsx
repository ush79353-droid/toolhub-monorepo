'use client';

interface LernerIndexResultsProps {
  hasResult: boolean;
}

/** Placeholder when inputs are incomplete — Lerner index stays inline in the form (ADR-023). */
export function LernerIndexResults({ hasResult }: LernerIndexResultsProps) {
  if (!hasResult) {
    return (
      <p className="text-sm text-muted-foreground">
        Enter price and marginal cost to see the Lerner index.
      </p>
    );
  }

  return null;
}