/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Bond price at 6% yield',
  inputs: {
    solveFor: 'price' as const,
    faceValue: 100,
    yieldPercent: 6,
    timeToMaturityYears: 3,
    annualCoupon: 5,
    couponMode: 'percent' as const,
    couponFrequency: 'annually' as const,
  },
  outputs: {
    price: 97.32698805053836,
    formattedPrice: '97.3270',
  },
  prose:
    'A 3-year bond with face value 100, 5% annual coupon, and 6% yield has a price of $97.3270.',
} as const;
