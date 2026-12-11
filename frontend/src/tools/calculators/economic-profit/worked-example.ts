/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Revenue minus explicit and implicit costs',
  inputs: {
    totalRevenue: 100000,
    explicitCosts: 40000,
    implicitCosts: 25000,
  },
  outputs: {
    economicProfit: 35000,
  },
  prose:
    'With total revenue of 100000, explicit costs of 40000, and implicit costs of 25000, economic profit is 35000.',
} as const;
