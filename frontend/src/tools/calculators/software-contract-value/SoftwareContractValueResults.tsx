'use client';

import { CURRENCY_DENOMINATION_NOTE } from '@/tools/shared/currency';
import type { SoftwareContractValueResult } from './types';

interface SoftwareContractValueResultsProps {
  result: SoftwareContractValueResult | null;
  invalid: boolean;
  incomplete: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function SoftwareContractValueResults({
  result,
  invalid,
  incomplete,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: SoftwareContractValueResultsProps) {
  if (invalid) {
    return (
      <p className="text-sm text-muted-foreground">
        Fix the highlighted fields to estimate software contract value.
      </p>
    );
  }

  if (incomplete || !result) {
    return (
      <p className="text-sm text-muted-foreground">
        Enter retail price per seat, seats, discount, and contract duration.{' '}
        {CURRENCY_DENOMINATION_NOTE}
      </p>
    );
  }

  return (
    <div className="space-y-2">
      <p className="text-xs leading-relaxed text-muted-foreground">
        Retail price is the monthly list price per seat. Contract value multiplies discounted seat
        cost by seats and total months ({result.contractMonths}). {CURRENCY_DENOMINATION_NOTE}
      </p>

</div>
  );
}
