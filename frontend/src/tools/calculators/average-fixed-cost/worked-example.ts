/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Fixed cost per unit',
  inputs: {
    totalFixedCost: 10000,
    numberOfUnits: 200,
    currency: 'PKR' as const,
  },
  outputs: {
    averageFixedCost: 50,
    formattedAverage: '50.00',
    shareAverage: 'PKR\u00a050.00',
  },
  prose:
    'A total fixed cost of 10,000 over 200 units gives an average fixed cost of 50.00 (PKR).',
} as const;
