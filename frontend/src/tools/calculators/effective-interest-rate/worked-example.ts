/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '12% annual rate compounded monthly',
  inputs: {
    annualInterestRatePercent: 12,
    compounding: 'monthly' as const,
  },
  outputs: {
    periodsPerYear: 12,
    periodicRatePercent: 1,
    eirPercent: 12.6825,
    formattedPeriodicRate: '1',
    formattedEir: '12.6825',
  },
  prose:
    'A 12% annual interest rate compounded monthly has a 1% periodic rate and an effective interest rate of 12.6825%.',
} as const;
