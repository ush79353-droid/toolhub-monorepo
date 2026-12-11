/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Ending receivables DSO over 365 days',
  inputs: {
    accountsReceivable: 50000,
    netCreditSales: 500000,
    periodDays: 365,
    balanceMethod: 'ending' as const,
  },
  outputs: {
    defined: true,
    arDays: 36.5,
    accountsReceivableUsed: 50000,
    netCreditSales: 500000,
    periodDays: 365,
  },
  prose:
    'With ending receivables of 50,000 and net credit sales of 500,000 over 365 days, A/R days (DSO) are 36.5.',
} as const;
