/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10-year-old boy BMI-for-age',
  inputs: {
    height: '140',
    heightUnit: 'cm' as const,
    weight: '32.7',
    weightUnit: 'kg' as const,
    healthOpen: true,
    ageYears: '10',
    sex: 'male' as const,
  },
  outputs: {
    bmi: 16.68367346938776,
    bmiPrime: 0.6673469387755104,
    formattedBmi: '16.68',
    formattedBmiPrime: '0.67',
    zScore: 0.029458378328821012,
    percentile: 51.17505457165228,
    formattedPercentile: '51.2',
    categoryId: 'healthy_weight',
    categoryLabel: 'Healthy weight',
    healthStatus: 'classified',
  },
  prose:
    'A 10-year-old boy at 140 cm and 32.7 kg has BMI 16.68 (≈51.2th CDC percentile), classified as healthy weight.',
} as const;
