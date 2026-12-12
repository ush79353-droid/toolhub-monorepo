/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '24-month girl at WHO median weight',
  inputs: {
    ageMonths: 24,
    sex: 'girl' as const,
    weightKg: 11.4775,
  },
  outputs: {
    zScore: 0,
    percentile: 50.000000050000004,
    medianWeightKg: 11.4775,
    formattedWeightKg: '11.48',
    formattedZScore: '0.00',
    formattedPercentile: '50.0',
  },
  prose:
    'A 24-month-old girl weighing 11.4775 kg (the WHO median) is at z-score 0.00 and the 50.0th weight-for-age percentile.',
} as const;