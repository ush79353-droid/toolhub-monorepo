/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Declining-balance value after 2 years at 15%',
  inputs: {
    initialValue: 1000000,
    carAgeYears: 2,
  },
  outputs: {
    reducedValue: 722500,
    after1Year: 614125,
    totalDepreciationToDate: 277500,
    annualRate: 0.15,
  },
  prose:
    'A car bought for 1,000,000 that is 2 years old at 15% annual depreciation has a reduced value of 722,500 and total depreciation to date of 277,500.',
} as const;
