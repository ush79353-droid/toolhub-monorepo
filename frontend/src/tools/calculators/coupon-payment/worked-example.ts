/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Semi-annual coupon on a $1,000 bond',
  inputs: {
    faceValue: 1000,
    annualCouponRatePercent: 5,
    paymentsPerAnnum: 2,
    marketPrice: 980,
  },
  outputs: {
    annualCoupon: 50,
    couponPayment: 25,
    currentYieldPercent: 5.1020408163265305,
  },
  prose:
    'A $1,000 face-value bond with a 5% annual coupon paid twice a year pays $25 per coupon and yields about 5.102041% at a $980 market price.',
} as const;
