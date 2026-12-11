/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1-year budgie to human age',
  inputs: {
    species: 'parakeet' as const,
    birdAgeYears: 1,
  },
  outputs: {
    birdAgeYears: 1,
    humanAgeYears: 10.371429,
    birdLifespanYears: 7,
    humanLifespanYears: 72.6,
    interpretation:
      '1 bird years ≈ 10.37 human years (avg lifespan 7 yrs).',
  },
  prose:
    'A 1-year parakeet (budgie, avg lifespan 7 yrs) is about 10.371429 human years (≈ 10.37).',
} as const;
