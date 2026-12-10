'use client';

interface PaybackPeriodResultsProps {
  hasResult: boolean;
}

export function PaybackPeriodResults({ hasResult }: PaybackPeriodResultsProps) {
  if (!hasResult) {
    return (
      <p className="text-sm text-muted-foreground">
        Enter an initial investment and cash flows to estimate payback and discounted payback.
      </p>
    );
  }

  return null;
}