/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Company Alpha constant-elasticity optimum',
  inputs: {
    marginalCost: 40,
    initialPrice: 100,
    initialQuantity: 100,
    finalPrice: 125,
    finalQuantity: 64,
  },
  outputs: {
    constantElasticity: -2,
    optimalPrice: 80,
    optimalQuantity: 156.25,
    profitAtOptimal: 6250,
  },
  prose:
    'With MC 40 and observed points (100, 100) → (125, 64), constant elasticity is −2, so the optimal price is 80 with quantity 156.25 and contribution 6,250.',
} as const;
