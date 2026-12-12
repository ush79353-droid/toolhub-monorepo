/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Equal abundances, natural log base',
  inputs: {
    abundances: [10, 10, 10],
    logBase: 2.718281828459045,
    precision: 6,
  },
  outputs: {
    shannon: 1.09861,
    evenness: 1,
    richness: 3,
    total: 30,
    interpretation: 'H′ ≈ 1.09861; evenness ≈ 1 (S = 3).',
  },
  prose:
    'With equal abundances 10, 10, and 10 (natural log base), Shannon H′ is 1.09861 with evenness 1 and richness 3.',
} as const;
