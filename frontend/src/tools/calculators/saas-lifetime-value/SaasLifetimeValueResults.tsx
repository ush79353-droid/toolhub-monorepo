'use client';

import { CURRENCY_DENOMINATION_NOTE } from '@/tools/shared/currency';
import type { SaasLifetimeValueResult } from './types';

interface SaasLifetimeValueResultsProps {
  result: SaasLifetimeValueResult | null;
  invalid: boolean;
  incomplete: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function SaasLifetimeValueResults({
  result,
  invalid,
  incomplete,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: SaasLifetimeValueResultsProps) {
  if (invalid) {
    return (
      <p className="text-sm text-muted-foreground">
        Fix the highlighted fields to estimate customer lifetime value.
      </p>
    );
  }

  if (incomplete || !result) {
    return (
      <p className="text-sm text-muted-foreground">
        Enter ARPA (or revenue and accounts), gross margin, churn, and account expansion.{' '}
        {CURRENCY_DENOMINATION_NOTE}
      </p>
    );
  }

  return (
    <div className="space-y-2">
      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.customerLifetimeValue === null
          ? 'No finite LTV estimate when churn is zero; lifetime would be unbounded in this simple model.'
          : 'LTV uses the same period for ARPA, expansion, and churn. Expansion is added to ARPA before applying margin and churn.'}{' '}
        {CURRENCY_DENOMINATION_NOTE}
      </p>
    </div>
  );
}
