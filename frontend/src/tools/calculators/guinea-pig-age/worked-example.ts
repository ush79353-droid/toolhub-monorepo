/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One guinea-pig year in human years',
  inputs: {
    pigAgeYears: 1,
  },
  outputs: {
    pigAgeYears: 1,
    humanAgeYears: 14,
    interpretation: '1 guinea-pig years ≈ 14 human years.',
  },
  prose:
    'A guinea pig age of 1 year corresponds to about 14 human years.',
} as const;
