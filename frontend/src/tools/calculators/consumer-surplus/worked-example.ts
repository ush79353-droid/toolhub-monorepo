/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Willingness to pay 150 vs price 100',
  inputs: {
    willingPrice: 150,
    actualPrice: 100,
  },
  outputs: {
    consumerSurplus: 50,
  },
  prose:
    'When willingness to pay is 150 and the actual price is 100, consumer surplus is 50.',
} as const;
