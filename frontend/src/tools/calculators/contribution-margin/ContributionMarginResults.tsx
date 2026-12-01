'use client';

import { CURRENCY_DENOMINATION_NOTE } from '@/tools/shared/currency';
import type { ContributionMarginResult } from './types';

interface ContributionMarginResultsProps {
  result: ContributionMarginResult | null;
  invalid: boolean;
  incomplete: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function ContributionMarginResults({
  result,
  invalid,
  incomplete,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: ContributionMarginResultsProps) {
  if (invalid) {
    return (
      <p className="text-sm text-muted-foreground">
        Fix the highlighted fields to calculate contribution margin, ratio, and profit.
      </p>
    );
  }

  if (incomplete || !result) {
    return (
      <p className="text-sm text-muted-foreground">
        Enter selling price, variable cost, units, and fixed costs. Results update as you type.{' '}
        {CURRENCY_DENOMINATION_NOTE}
      </p>
    );
  }

  return (
    <div className="space-y-2">
      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.contributionMarginRatioPercent === null
          ? 'Contribution margin ratio is omitted when selling price is zero so the page never shows Infinity or NaN.'
          : 'Profit can be negative when fixed costs exceed contribution margin.'}{' '}
        {CURRENCY_DENOMINATION_NOTE}
      </p>

</div>
  );
}
