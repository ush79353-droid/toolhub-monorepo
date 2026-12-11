/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Average AR method over 365 days',
  inputs: {
    method: 'average-ar' as const,
    averageReceivable: 50000,
    totalCreditSales: 500000,
    durationDays: 365,
  },
  outputs: {
    defined: true,
    collectionPeriodDays: 36.5,
    averageReceivable: 50000,
    totalCreditSales: 500000,
    durationDays: 365,
  },
  prose:
    'With average receivables of 50,000 and credit sales of 500,000 over 365 days, the average collection period is 36.5 days.',
} as const;
