/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Compound maturity over two years',
  inputs: {
    principal: 2000,
    annualInterestRatePercent: 3,
    duration: 2,
    durationUnit: 'years' as const,
  },
  outputs: {
    maturityValue: 2121.7999999999997,
    interestEarned: 121.79999999999973,
    durationYears: 2,
  },
  prose:
    'A principal of 2000 at 3% annual interest for 2 years matures to 2121.7999999999997, earning 121.79999999999973 in interest.',
} as const;
