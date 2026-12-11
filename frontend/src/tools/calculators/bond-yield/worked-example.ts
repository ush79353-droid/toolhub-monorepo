/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Yield on a discounted annual coupon bond',
  inputs: {
    faceValue: 1000,
    bondPrice: 950,
    annualCouponRatePercent: 5,
    couponFrequency: 'annually' as const,
    yearsToMaturity: 10,
  },
  outputs: {
    bondYieldPercent: 5.66871755914293,
    periodsPerYear: 1,
    totalPeriods: 10,
  },
  prose:
    'A $1,000 face-value bond with a 5% annual coupon, 10 years to maturity, and a market price of $950 has a bond yield of 5.66871755914293%.',
} as const;
