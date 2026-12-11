'use client';

interface HhiResultsProps {
  hasResult: boolean;
}

/** Placeholder when no valid HHI yet — copy/share live on CalculatorActionsBar. */
export function HhiResults({ hasResult }: HhiResultsProps) {
  if (!hasResult) {
    return (
      <p className="text-sm text-muted-foreground">
        Enter one or more firm market shares to see the HHI.
      </p>
    );
  }

  return null;
}