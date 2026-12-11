/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Current yield on a discounted coupon bond',
  inputs: {
    faceValue: 1000,
    couponRatePercent: 5,
    paymentsPerYear: 2,
    bondPrice: 950,
  },
  outputs: {
    annualCoupon: 50,
    couponPerPeriod: 25,
    currentYieldPercent: 5.263157894736842,
  },
  prose:
    'A $1,000 face-value bond with a 5% coupon paid semiannually priced at $950 has an annual coupon of $50 and a current yield of 5.263157894736842%.',
} as const;
