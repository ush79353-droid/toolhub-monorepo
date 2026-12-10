'use client';

import type { ConversionRateResult } from './types';

interface ConversionRateResultsProps {
  result: ConversionRateResult | null;
  invalid: boolean;
  incomplete: boolean;
}

export function ConversionRateResults({
  result,
  invalid,
  incomplete,
}: ConversionRateResultsProps) {
  if (invalid) {
    return (
      <p className="text-sm text-muted-foreground">
        Fix the highlighted fields to calculate conversion rate.
      </p>
    );
  }

  if (incomplete || !result) {
    return (
      <p className="text-sm text-muted-foreground">
        Enter conversions and clicks or visits to see the conversion rate.
      </p>
    );
  }

  return null;
}