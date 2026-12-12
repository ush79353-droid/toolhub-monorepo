/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Yield to maturity on a discount bond',
  inputs: {
    faceValue: 1000,
    bondPrice: 950,
    annualCouponRate: 5,
    couponFrequency: 1,
    yearsToMaturity: 10,
  },
  outputs: {
    yieldToMaturityPercent: 5.66871755914293,
    numberOfPeriods: 10,
    couponPayment: 50,
    annualCouponIncome: 50,
    formattedYtm: '5.67%',
  },
  prose:
    'A $1,000 face-value bond with a 5% annual coupon, 10 years to maturity, priced at $950, has a yield to maturity of 5.67% (5.66871755914293%).',
} as const;