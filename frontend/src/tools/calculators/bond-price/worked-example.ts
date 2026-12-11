/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Par bond priced at face value',
  inputs: {
    faceValue: 1000,
    annualCouponRatePercent: 5,
    couponFrequency: 'annually' as const,
    yearsToMaturity: 10,
    yieldToMaturityPercent: 5,
  },
  outputs: {
    annualCoupon: 50,
    couponPerPeriod: 50,
    bondPrice: 1000,
    periodsPerYear: 1,
    totalPeriods: 10,
  },
  prose:
    'A $1,000 face-value bond with a 5% annual coupon, 10 years to maturity, and a 5% yield to maturity prices at par: $1,000.',
} as const;
