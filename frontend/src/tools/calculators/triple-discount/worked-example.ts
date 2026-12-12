/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Three sequential 20% discounts',
  inputs: {
    originalPrice: 10000,
    firstDiscountPercent: 20,
    secondDiscountPercent: 20,
    thirdDiscountPercent: 20,
  },
  outputs: {
    finalPrice: 5120.000000000001,
    priceDifference: 4879.999999999999,
    effectiveDiscountPercent: 48.79999999999999,
  },
  prose:
    'An original price of 10,000 with three sequential 20% discounts leaves a final price of 5,120 and an effective discount of 48.8%.',
} as const;
