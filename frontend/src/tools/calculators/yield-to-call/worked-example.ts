/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Yield to call on a bond trading at a discount',
  inputs: {
    annualInterest: 80,
    callPrice: 1000,
    marketPrice: 950,
    yearsUntilCall: 5,
  },
  outputs: {
    yieldToCallPercent: 9.295327539501711,
    yearsUntilCall: 5,
    formattedYtc: '9.30%',
  },
  prose:
    'With $80 annual interest, a $1,000 call price, a $950 market price, and 5 years until call, yield to call is 9.30% (9.295327539501711%).',
} as const;