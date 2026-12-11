/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'NSFR with ASF 170M and RSF 150M',
  inputs: {
    availableStableFunding: 170_000_000,
    requiredStableFunding: 150_000_000,
  },
  outputs: {
    nsfrPercent: 113.33333333333333,
    fundingGap: 20_000_000,
    coverageMultiple: 1.1333333333333333,
    formattedNsfr: '113.33%',
    status: 'above' as const,
  },
  prose:
    'With available stable funding of 170,000,000 and required stable funding of 150,000,000, the NSFR is 113.33%.',
} as const;
