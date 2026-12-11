/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Simple triangle deadweight loss',
  inputs: {
    originalPrice: 10,
    newPrice: 14,
    originalQuantity: 1000,
    newQuantity: 800,
  },
  outputs: {
    priceDifference: 4,
    quantityDifference: 200,
    deadweightLoss: 400,
    display: '$400.00',
  },
  prose:
    'When price rises from 10 to 14 and quantity falls from 1000 to 800, triangle deadweight loss is ½ × 4 × 200 = $400.00.',
} as const;
