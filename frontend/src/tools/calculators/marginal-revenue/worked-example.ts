/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Revenue rise from 10000 to 12500',
  inputs: {
    initialRevenue: 10000,
    finalRevenue: 12500,
    initialQuantity: 100,
    finalQuantity: 125,
  },
  outputs: {
    changeRevenue: 2500,
    changeQuantity: 25,
    marginalRevenue: 100,
    undefinedMarginalRevenue: false,
  },
  prose:
    'Revenue rising from 10000 to 12500 as quantity rises from 100 to 125 gives a change in revenue of 2500, change in quantity of 25, and marginal revenue of 100.',
} as const;
