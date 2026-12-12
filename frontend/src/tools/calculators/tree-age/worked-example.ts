/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'American elm 1 inch DBH',
  inputs: {
    speciesId: 'american-elm',
    known: 'diameter' as const,
    circumferenceCm: '',
    diameterCm: '2.54',
  },
  outputs: {
    speciesName: 'American elm',
    growthFactor: 4,
    circumferenceCm: 7.9796,
    diameterCm: 2.54,
    diameterInches: 1,
    ageYears: 4,
    interpretation:
      'Estimated age ≈ 4 years (American elm, growth factor 4; DBH 1 in).',
  },
  prose:
    'An American elm with 1 inch (2.54 cm) DBH has growth factor 4, so estimated age is about 4 years.',
} as const;
