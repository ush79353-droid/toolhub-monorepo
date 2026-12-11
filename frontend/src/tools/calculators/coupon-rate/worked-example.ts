/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Semi-annual $25 coupon on $1,000 face',
  inputs: {
    currency: 'USD',
    solveTarget: 'couponRate',
    faceValue: '1000',
    couponPerPeriod: '25',
    frequency: 'semiannually',
    annualCoupon: '',
    couponRatePercent: '',
  },
  outputs: {
    paymentsPerYear: 2,
    faceValue: 1000,
    couponPerPeriod: 25,
    annualCoupon: 50,
    couponRatePercent: 5,
    formattedCouponRate: '5.00%',
  },
  prose:
    'A $1,000 face-value bond paying $25 semiannually has an annual coupon of $50 and a 5.00% coupon rate.',
} as const;
