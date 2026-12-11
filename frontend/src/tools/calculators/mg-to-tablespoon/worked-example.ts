/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10,000 mg salt to US tablespoons',
  inputs: {
    source: 'milligrams' as const,
    substanceId: 'salt',
    densityValue: 1217,
    densityUnit: 'kgPerM3' as const,
    tablespoonStandard: 'us' as const,
    milligrams: 10_000,
  },
  outputs: {
    milligrams: 10000,
    tablespoons: 0.5556947033992276,
    densityGPerMl: 1.217,
    tablespoonMl: 14.78676478125,
    explanation:
      '10000 mg ÷ (1000 × 1.217 g/mL × 14.78676478125 mL) = 0.55569470339923 US tbsp',
    displayTablespoons: '0.55569470339923',
  },
  prose:
    '10,000 mg of salt (density 1.217 g/mL) equals 0.55569470339923 US tbsp.',
} as const;
