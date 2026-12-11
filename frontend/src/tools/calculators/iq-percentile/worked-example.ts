/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'IQ 100 at the 50th percentile (SD 15)',
  inputs: {
    iqScore: 100,
    standardDeviation: 15 as const,
  },
  outputs: {
    zScore: 0,
    percentile: 50,
    formattedPercentile: '50',
    formattedZScore: '0.00',
  },
  prose:
    'An IQ score of 100 with standard deviation 15 has z-score 0.00 and sits at the 50th percentile under the normal model.',
} as const;
