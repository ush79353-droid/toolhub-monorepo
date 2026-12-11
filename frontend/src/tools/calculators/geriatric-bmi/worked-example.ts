/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'BMI for 70 kg at 1.75 m',
  inputs: {
    weightKg: 70,
    heightM: 1.75,
  },
  outputs: {
    bmi: 22.857142857142858,
    category: 'underweight' as const,
  },
  prose:
    'A weight of 70 kg and height of 1.75 m give a BMI of 22.857142857142858, classified as underweight on older-adult bands.',
} as const;
