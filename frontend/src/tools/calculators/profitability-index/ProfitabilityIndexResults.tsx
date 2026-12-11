'use client';

interface ProfitabilityIndexResultsProps {
  hasResult: boolean;
  incomplete: boolean;
  invalid: boolean;
}

export function ProfitabilityIndexResults({
  hasResult,
  incomplete,
  invalid,
}: ProfitabilityIndexResultsProps) {
  if (invalid) {
    return (
      <p className="text-sm text-rose-600" role="alert">
        Fix the highlighted fields to calculate PI.
      </p>
    );
  }

  if (!hasResult) {
    return (
      <p className="text-sm text-muted-foreground">
        {incomplete
          ? 'Enter initial investment and PV of future cash flow to calculate PI.'
          : 'Enter valid inputs to calculate the profitability index.'}
      </p>
    );
  }

  return null;
}