/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '12-month girl at WHO median head circumference',
  inputs: {
    ageMonths: 12,
    sex: 'girl' as const,
    headCircCm: 44.8965,
  },
  outputs: {
    zScore: 0,
    percentile: 50.000000050000004,
    medianHeadCm: 44.8965,
    standard: 'who' as const,
    formattedHeadCm: '44.9',
    formattedZScore: '0.00',
    formattedPercentile: '50.0',
    formattedMedian: '44.9',
  },
  prose:
    'A 12-month-old girl with head circumference 44.8965 cm is at the WHO median (z-score 0, about the 50.0th percentile).',
} as const;
