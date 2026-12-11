/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Change in cost over change in quantity',
  inputs: {
    changeInTotalCost: 15000,
    changeInQuantity: 200,
  },
  outputs: {
    marginalCost: 75,
  },
  prose:
    'When total cost rises by 15000 as quantity rises by 200, marginal cost is 75 per unit.',
} as const;
