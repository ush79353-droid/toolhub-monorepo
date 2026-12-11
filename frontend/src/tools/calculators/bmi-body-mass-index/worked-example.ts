/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Adult BMI at 80 kg and 2 m',
  inputs: {
    sex: 'female' as const,
    height: '2',
    heightUnit: 'm' as const,
    weight: '80',
    weightUnit: 'kg' as const,
    advancedOpen: false,
    age: '',
    athlete: false,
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
  },
  prose:
    'At 80 kg and 2 m, BMI is 20.00 (BMI Prime 0.80), in the WHO normal range, with a healthy weight band of 74.0 – 99.6 kg.',
} as const;
