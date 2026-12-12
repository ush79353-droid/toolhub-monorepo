/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Male Enright–Sherrill predicted 6MWD',
  inputs: {
    sex: 'male' as const,
    ageYears: 60,
    heightCm: 175,
    weightKg: 80,
    observedMeters: 573.75,
    predictedUnit: 'm' as const,
  },
  outputs: {
    predictedMeters: 573.75,
    predictedDisplay: '573.8',
    predictedUnit: 'm' as const,
    observedMeters: 573.75,
    percentOfExpected: 100,
    percentDisplay: '100',
    domainOk: true,
    domainMessage: null,
  },
  prose:
    'For a 60-year-old male 175 cm and 80 kg, Enright–Sherrill predicts 573.75 m; walking 573.75 m is 100% of expected.',
} as const;
