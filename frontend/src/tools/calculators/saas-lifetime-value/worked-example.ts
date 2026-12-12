/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'ARPA 100 at 100% margin and 10% churn',
  inputs: {
    arpa: 100,
    dontKnowArpa: false,
    recurringRevenue: null,
    numberOfAccounts: null,
    grossMarginPercent: 100,
    churnPercent: 10,
    accountExpansion: 0,
    currency: 'USD' as const,
  },
  outputs: {
    arpa: 100,
    grossMarginPercent: 100,
    churnPercent: 10,
    accountExpansion: 0,
    customerLifetimeValue: 1000,
    currency: 'USD' as const,
    derivedFromRevenue: false,
  },
  prose:
    'With ARPA $100, 100% gross margin, 10% churn, and no account expansion, customer lifetime value is $1,000.',
} as const;
