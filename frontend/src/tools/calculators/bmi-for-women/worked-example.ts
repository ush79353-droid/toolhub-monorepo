/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Adult female BMI at 80 kg and 2 m',
  inputs: {
    height: '2',
    heightUnit: 'm' as const,
    weight: '80',
    weightUnit: 'kg' as const,
    age: '30',
  },
  outputs: {
    bmi: 20,
    bmiPrime: 0.8,
    formattedBmi: '20.00',
    formattedBmiPrime: '0.80',
    categoryId: 'normal',
    categoryLabel: 'Normal range',
    healthyWeightMinKg: 74,
    healthyWeightMaxKg: 99.6,
    formattedHealthyWeightRange: '74.0 – 99.6 kg',
    ageInterpretation: 'adult',
  },
  prose:
    'A 30-year-old woman at 80 kg and 2 m has BMI 20.00 (BMI Prime 0.80), WHO normal range, with a healthy weight band of 74.0 – 99.6 kg.',
} as const;
