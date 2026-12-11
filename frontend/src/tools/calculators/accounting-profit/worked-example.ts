/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Accounting profit from revenue and explicit costs',
  inputs: {
    totalRevenue: 100000,
    operationExpenses: 25000,
    interest: 12000,
    depreciation: 10000,
    taxes: 15000,
  },
  outputs: {
    totalExplicitCosts: 62000,
    accountingProfit: 38000,
  },
  prose:
    'Revenue of 100,000 minus explicit costs of 62,000 (25,000 + 12,000 + 10,000 + 15,000) yields an accounting profit of 38,000.',
} as const;
