/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '15% custom rental commission',
  inputs: {
    annualRent: 120000,
    monthlyRent: 10000,
    customPercent: 15,
  },
  outputs: {
    halfMonth: 5000,
    oneMonth: 10000,
    oneHalfMonth: 15000,
    customAmount: 18000,
  },
  prose:
    'On $10,000 monthly rent ($120,000 annual) with a 15% custom rate, half-month commission is 5000, one month is 10000, one-and-a-half months is 15000, and the custom fee is 18000.',
} as const;
