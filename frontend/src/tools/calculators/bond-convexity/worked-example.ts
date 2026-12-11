/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Par bond convexity at 5%',
  inputs: {
    faceValue: 1000,
    annualCouponRatePercent: 5,
    couponFrequency: 'annually' as const,
    yearsToMaturity: 10,
    yieldToMaturityPercent: 5,
    yieldDifferentialPercent: 0.01,
  },
  outputs: {
    couponPerPeriod: 50,
    annualCoupon: 50,
    bondPrice: 1000,
    bondConvexity: 74.99768985326227,
  },
  prose:
    'A 10-year par bond (face 1000, 5% annual coupon, 5% YTM) has convexity ≈ 74.997690.',
} as const;
