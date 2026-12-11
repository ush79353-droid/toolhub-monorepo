/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10 mutants in 1e6 cells',
  inputs: {
    mutants: 10,
    cellCulture: 1e6,
  },
  outputs: {
    mutationFrequency: 0.00001,
    interpretation: 'Mutation frequency μ ≈ 1.0000e-5.',
  },
  prose:
    'With 10 mutants among 1,000,000 cells in culture, the mutation frequency μ is 0.00001 (1.0000e-5).',
} as const;
