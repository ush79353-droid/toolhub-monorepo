/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '16-week SFH at INTERGROWTH median',
  inputs: {
    mode: 'percentile' as const,
    gaWeeksText: '16',
    gaDaysText: '0',
    measuredSfhText: '15.810294588532479',
    sfhUnit: 'cm' as const,
    motherOver91kg: false,
    vertexStation: 'above' as const,
  },
  outputs: {
    exactWeeks: 16,
    measuredSfhCm: 15.810294588532479,
    expectedSfhCm: 15.810294588532479,
    sdCm: 1.4052059,
    zScore: 0,
    percentile: 50.000000050000004,
    statusHeadline: 'SFH percentile',
  },
  prose:
    'At 16 weeks + 0 days, a measured SFH of 15.810294588532479 cm matches the INTERGROWTH median, so z = 0 and the percentile is about 50.000000050000004.',
} as const;
