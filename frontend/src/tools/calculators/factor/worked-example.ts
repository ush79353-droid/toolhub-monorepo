/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Positive factors of 36',
  inputs: {
    n: 36,
  },
  outputs: {
    factors: [1, 2, 3, 4, 6, 9, 12, 18, 36],
    factorCount: 9,
    factorizationLabel: '36 = 2^2×3^2',
    numberClass: 'composite',
    primaryResult: 'Factors of 36: 1, 2, 3, 4, 6, 9, 12, 18, 36',
  },
  prose:
    'The positive factors of 36 are 1, 2, 3, 4, 6, 9, 12, 18, and 36 (9 factors); its prime factorization is 36 = 2^2×3^2.',
} as const;
