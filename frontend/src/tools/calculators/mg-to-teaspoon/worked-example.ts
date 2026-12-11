/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '6,000 mg salt to US teaspoons',
  inputs: {
    source: 'milligrams' as const,
    substanceId: 'salt',
    densityValue: 1217,
    densityUnit: 'kgPerM3' as const,
    teaspoonStandard: 'us' as const,
    milligrams: 6000,
  },
  outputs: {
    milligrams: 6000,
    teaspoons: 1.0002504661186096,
    densityGPerMl: 1.217,
    teaspoonMl: 4.92892159375,
    explanation:
      '6000 mg ÷ (1000 × 1.217 g/mL × 4.92892159375 mL) = 1.000250466119 US tsp',
    displayTeaspoons: '1.000250466119',
  },
  prose:
    '6,000 mg of salt (density 1.217 g/mL) equals 1.000250466119 US tsp.',
} as const;
