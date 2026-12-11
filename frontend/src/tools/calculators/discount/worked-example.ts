/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '20% off an original price of 10,000',
  inputs: {
    originalPrice: 10000,
    discountPercent: 20,
  },
  outputs: {
    discountAmount: 2000,
    finalPrice: 8000,
    formattedDiscount: '2,000.00',
    formattedFinal: '8,000.00',
  },
  prose:
    'A 20% discount on an original price of 10,000 saves 2,000.00 and leaves a final price of 8,000.00.',
} as const;
