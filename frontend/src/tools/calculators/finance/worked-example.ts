/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Future value of loan with annual payments',
  inputs: {
    mode: 'FV' as const,
    n: 10,
    iy: 6,
    pv: 20000,
    pmt: -2000,
    fv: 0,
    paymentFrequency: 'annually' as const,
    compoundingFrequency: 'annually' as const,
    paymentTiming: 'end' as const,
    currency: 'USD' as const,
  },
  outputs: {
    fv: -9455.364046095296,
    calculatedValue: -9455.364046095296,
    totalPayments: -20000,
    totalInterest: -9455.364046095296,
    periodRate: 0.06000000000000005,
    summaryText:
      'Based on the values provided, the calculated future value is $-9,455.36.',
  },
  prose:
    'With PV 20,000, PMT −2,000, N 10, and 6% annual interest (end-of-period), the calculated future value is −9,455.364046095296 (−$9,455.36).',
} as const;
