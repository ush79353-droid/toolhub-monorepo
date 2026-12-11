/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Gordon growth DDM stock value',
  inputs: {
    expectedDividend: 2.2,
    costOfEquityDecimal: 0.1,
    growthRateDecimal: 0.05,
  },
  outputs: {
    stockValue: 44,
  },
  prose:
    'With an expected dividend of 2.2, cost of equity 10%, and growth 5%, the Gordon growth model stock value is 44.',
} as const;
