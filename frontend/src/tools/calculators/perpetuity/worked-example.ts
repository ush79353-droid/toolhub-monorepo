/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Zero-growth perpetuity at 10% discount',
  inputs: {
    dividend: 1_000,
    discountRatePercent: 10,
    growthRatePercent: 0,
    currency: 'PKR' as const,
  },
  outputs: {
    presentValue: 10_000,
    formattedPresentValue: '10,000.00',
  },
  prose:
    'A 1,000 dividend with a 10% discount rate and 0% growth has a perpetuity present value of 10,000.00.',
} as const;
