/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Annual compound growth for 10 years',
  inputs: {
    presentValue: 100000,
    annualReturnPercent: 10,
    termYears: 10,
    frequency: 'annually' as const,
  },
  outputs: {
    futureValue: 259374.24601000024,
  },
  prose:
    'A lumpsum of 100000 at 10% annual compounding for 10 years grows to 259374.24601000024.',
} as const;
