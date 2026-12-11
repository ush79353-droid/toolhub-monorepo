/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Adult BMI from height and weight',
  inputs: {
    age: 20,
    sex: 'female' as const,
    heightMeters: 1.8,
    weightKg: 60,
  },
  outputs: {
    bmi: 18.51851851851852,
    formattedBmi: '18.52',
    age: 20,
    sex: 'female' as const,
    heightMeters: 1.8,
    weightKg: 60,
    adultReferenceApplicable: true,
    healthyRangeLabel: '18.5 – 24.9 kg/m²',
  },
  prose:
    'A 20-year-old female who is 1.8 m tall and weighs 60 kg has a BMI of 18.52.',
} as const;
