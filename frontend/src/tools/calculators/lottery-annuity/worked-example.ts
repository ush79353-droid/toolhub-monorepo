/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Equal lottery annuity with zero growth and discount',
  inputs: {
    prizePresentValue: 100000,
    years: 10,
    growthRate: 0,
    returnRate: 0,
  },
  outputs: {
    firstPayout: 10000,
  },
  prose:
    'A 100,000 prize paid over 10 years with 0% growth and 0% return starts at a first payout of 10,000.',
} as const;
