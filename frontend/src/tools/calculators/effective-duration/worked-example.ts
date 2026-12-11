/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '3-year 8% annual coupon bond at 8% YTM',
  inputs: {
    mode: 'standard' as const,
    currency: 'USD' as const,
    faceValue: '10000',
    annualCouponRatePercent: '8',
    frequency: 'annually' as const,
    yearsToMaturity: '3',
    yieldToMaturityPercent: '8',
    yieldDifferentialPercent: '1',
  },
  outputs: {
    annualCoupon: 800,
    couponPerPeriod: 800,
    basePrice: 9999.999999999996,
    priceYieldDown: 10262.431604441637,
    priceYieldUp: 9746.87053340118,
    effectiveDuration: 2.577805355202291,
    effectiveConvexity: 9.30213784282387,
    formattedDuration: '2.5778 years',
    formattedBasePrice: '$10,000.00',
    formattedPriceDown: '$10,262.43',
    formattedPriceUp: '$9,746.87',
  },
  prose:
    'A $10,000 face-value bond with an 8% annual coupon, 3 years to maturity, and 8% YTM has an effective duration of 2.5778 years when yields shift by 1 percentage point.',
} as const;
