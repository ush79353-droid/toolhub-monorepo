/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '20% off a 5000 price',
  inputs: {
    priceBefore: 5000,
    discountPercent: 20,
  },
  outputs: {
    discountAmount: 1000,
    priceAfter: 4000,
  },
  prose:
    'A 20% discount on a price of 5000 saves 1000, leaving a price after discount of 4000.',
} as const;
