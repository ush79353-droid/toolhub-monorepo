/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Lose to BMI 22 from 85 kg at 175 cm',
  inputs: {
    height: '175',
    heightUnit: 'cm' as const,
    weight: '85',
    weightUnit: 'kg' as const,
    targetBmi: '22',
    targetPrime: '0.88',
    targetWeight: '67.375',
    targetWeightUnit: 'kg' as const,
    lastTargetEdit: 'bmi' as const,
    sex: '',
    age: '',
  },
  outputs: {
    bmi: 27.755102040816325,
    bmiPrime: 1.110204081632653,
    formattedBmi: '27.76',
    formattedBmiPrime: '1.11',
    categoryId: 'overweight',
    targetBmi: 22,
    targetPrime: 0.88,
    targetWeightKg: 67.375,
    formattedTargetBmi: '22.00',
    formattedTargetPrime: '0.88',
    formattedTargetWeight: '67.38',
    weightChangeKg: 17.625,
    weightChangeKind: 'loss',
    formattedWeightChange: '17.63 kg to lose',
  },
  prose:
    'At 85 kg and 175 cm (BMI 27.76), reaching target BMI 22.00 requires losing 17.63 kg to about 67.38 kg.',
} as const;
