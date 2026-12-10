'use client';

import type { EmvResult } from './types';

interface EmvResultsProps {
  result: EmvResult | null;
  invalid: boolean;
  incomplete: boolean;
}

export function EmvResults({ result, invalid, incomplete }: EmvResultsProps) {
  if (invalid) {
    return (
      <p className="text-sm text-muted-foreground">
        Fix the highlighted fields to calculate expected monetary value.
      </p>
    );
  }

  if (incomplete || !result) {
    return (
      <p className="text-sm text-muted-foreground">
        Enter impact and probability for each risk to see total EMV.
      </p>
    );
  }

  return null;
}