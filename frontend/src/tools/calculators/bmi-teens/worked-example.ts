/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '15-year-old male teen BMI-for-age',
  inputs: {
    height: '170',
    heightUnit: 'cm' as const,
    weight: '60',
    weightUnit: 'kg' as const,
    calculateOpen: true,
    healthOpen: true,
    sex: 'male' as const,
    age: '15',
  },
  outputs: {
    bmi: 20.761245674740486,
    bmiPrime: 0.8304498269896194,
    formattedBmi: '20.76',
    formattedBmiPrime: '0.83',
    percentile: 62.33172222137331,
    zScore: 0.31420490481856955,
    formattedPercentile: '62.3',
    categoryId: 'healthy',
    categoryLabel: 'Healthy weight',
    interpretationStatus: 'ready',
  },
  prose:
    'A 15-year-old male at 170 cm and 60 kg has BMI 20.76 (≈62.3th CDC percentile), classified as healthy weight.',
} as const;
