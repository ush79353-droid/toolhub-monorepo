/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '12-month girl at WHO median length',
  inputs: {
    ageMonths: 12,
    sex: 'girl' as const,
    heightCm: 74.015,
  },
  outputs: {
    measurementMode: 'length' as const,
    zScore: 0,
    percentile: 50.000000050000004,
    medianHeightCm: 74.015,
    formattedHeightCm: '74.0',
    formattedZScore: '0.00',
    formattedPercentile: '50.0',
    formattedMedian: '74.0',
  },
  prose:
    'A 12-month-old girl at 74.015 cm (WHO median) has a z-score of 0.00 and is at the 50.0 percentile for length-for-age.',
} as const;
