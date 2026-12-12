/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '30,000 at 5% over 10 years',
  inputs: {
    principal: 30000,
    annualRatePercent: 5,
    termYears: 10,
    termMonths: 0,
  },
  outputs: {
    paymentCount: 120,
    monthlyPayment: 318.1965457172265,
  },
  prose:
    'A student loan of 30,000 at 5% APR over 10 years has 120 monthly payments of about 318.20.',
} as const;
