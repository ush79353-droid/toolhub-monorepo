'use client';

interface RoasResultsProps {
  hasResult: boolean;
}

export function RoasResults({ hasResult }: RoasResultsProps) {
  if (!hasResult) {
    return (
      <p className="text-sm text-muted-foreground">
        Enter ad spend and ad revenue to calculate ROAS and ad-only ROI.
      </p>
    );
  }

  return null;
}