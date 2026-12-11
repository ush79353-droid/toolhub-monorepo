/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Historical CPI adjustment of $1,000',
  inputs: {
    originalAmount: 1000,
    referenceCPI: 200,
    targetCPI: 260,
    yearsElapsed: 10,
  },
  outputs: {
    adjustedAmount: 1300,
    cumulativeInflationPercent: 30,
    averageAnnualInflationPercent: 2.6583631304232025,
  },
  prose:
    'An amount of $1,000 when the CPI was 200 adjusts to $1,300 when the CPI is 260 — about 30% cumulative inflation, or roughly 2.658363% per year over 10 years.',
} as const;
