/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '$200 at 25% off',
  inputs: {
    originalPrice: 200,
    discountPercent: 25,
  },
  outputs: {
    firstDiscountAmount: 50,
    totalSavings: 50,
    discountedPrice: 150,
    effectiveDiscountPercent: 25,
  },
  prose:
    'A $200 item at 25% off saves $50 and costs $150 before tax.',
} as const;
