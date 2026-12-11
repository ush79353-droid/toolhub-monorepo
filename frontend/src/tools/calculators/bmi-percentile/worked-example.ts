/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '24-month boy at median WHO BMI',
  inputs: {
    ageMonths: 24,
    sex: 'boy' as const,
    bmi: 15.7356,
  },
  outputs: {
    bmi: 15.7356,
    zScore: 0,
    percentile: 50.000000050000004,
    medianBmi: 15.7356,
    formattedBmi: '15.74',
    formattedZScore: '0.00',
    formattedPercentile: '50.0',
  },
  prose:
    'A 24-month-old boy with BMI 15.7356 (the WHO median) sits at z-score 0.00 and the 50.0th percentile.',
} as const;
