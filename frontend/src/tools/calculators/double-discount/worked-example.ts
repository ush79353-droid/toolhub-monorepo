/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Two sequential 20% discounts',
  inputs: {
    originalPrice: 10000,
    firstDiscountPercent: 20,
    secondDiscountPercent: 20,
  },
  outputs: {
    finalPrice: 6400,
    totalSavings: 3600,
    effectiveDiscountPercent: 36,
  },
  prose:
    'Two sequential 20% discounts on a price of 10,000 leave a final price of 6,400 (3,600 saved), an effective discount of 36%, not 40%.',
} as const;
