'use client';

interface FullTimeEquivalentResultsProps {
  hasResult: boolean;
}

/** Placeholder when no FTE yet — result value stays inline in the form (ADR-023). */
export function FullTimeEquivalentResults({ hasResult }: FullTimeEquivalentResultsProps) {
  if (!hasResult) {
    return (
      <p className="text-sm text-muted-foreground">
        Enter full-time and part-time employees and hours to see FTE.
      </p>
    );
  }

  return null;
}