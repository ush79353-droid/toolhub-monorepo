/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Semiannual 5% coupon EAY',
  inputs: {
    faceValue: 1000,
    annualCouponPayment: 50,
    couponFrequency: 'semiannually' as const,
    currency: 'USD' as const,
  },
  outputs: {
    couponRatePercent: 5,
    compoundsPerYear: 2,
    effectiveAnnualYieldPercent: 5.062499999999992,
    formattedCouponRatePercent: '5',
    formattedEffectiveAnnualYieldPercent: '5.0625',
  },
  prose:
    'A face value of 1000 with an annual coupon payment of 50 paid semiannually has a 5% coupon rate and an effective annual yield of 5.0625%.',
} as const;
