/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '12% nominal rate compounded monthly',
  inputs: {
    annualInterestRatePercent: 12,
    compoundFrequency: 'monthly' as const,
  },
  outputs: {
    periodicRatePercent: 1,
    earPercent: 12.682503013196971,
    compoundsPerYear: 12,
    formattedPeriodicRate: '1',
    formattedEar: '12.6825',
  },
  prose:
    'A 12% annual rate compounded monthly has a 1% periodic rate and an effective annual rate of 12.6825%.',
} as const;
