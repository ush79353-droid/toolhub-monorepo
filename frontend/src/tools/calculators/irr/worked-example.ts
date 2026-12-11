/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'IRR for a 1000 investment with two 600 cash flows',
  inputs: {
    initialInvestment: 1000,
    cashFlows: [600, 600],
  },
  outputs: {
    irrPercent: 13.066238629180754,
    formattedIrr: '13.0662',
    yearsUsed: 2,
  },
  prose:
    'An initial investment of 1000 with cash flows of 600 and 600 over 2 years has an IRR of 13.0662%.',
} as const;
