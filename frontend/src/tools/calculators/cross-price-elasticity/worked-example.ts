/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Initial-value cross-price elasticity for substitutes',
  inputs: {
    initialPriceA: 10,
    finalPriceA: 12,
    initialDemandB: 1000,
    finalDemandB: 1200,
  },
  outputs: {
    priceChangePercentage: 20,
    demandChangePercentage: 20,
    elasticity: 1,
    relationship: 'substitutes',
    magnitude: 'unitMagnitude',
    display: '+1.00',
  },
  prose:
    'When Product A’s price rises from 10 to 12 (20%) and Product B’s demand rises from 1000 to 1200 (20%), cross-price elasticity is +1.00 (unit-magnitude substitutes).',
} as const;
