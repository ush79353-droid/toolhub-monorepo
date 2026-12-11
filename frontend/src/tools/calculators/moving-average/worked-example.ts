/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '3-period simple moving average',
  inputs: {
    prices: [100, 120, 140],
    length: 3,
    currency: 'PKR' as const,
  },
  outputs: {
    sma: 120,
    smaDisplay: '120.00',
    usedPrices: [100, 120, 140],
  },
  prose:
    'The 3-period simple moving average of prices 100, 120, and 140 is 120.00.',
} as const;
