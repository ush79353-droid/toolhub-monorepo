/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Phenotypic mutation rate x/(2N)',
  inputs: {
    method: 'phenotypic' as const,
    mutantOffsprings: 2,
    totalOffsprings: 1000,
    mutants: 0,
    generations: 0,
    sequenceSize: 0,
    zeroMutants: 0,
    totalCells: 0,
  },
  outputs: {
    method: 'phenotypic',
    mutationRate: 0.001,
    interpretation: 'Per-locus phenotypic μ ≈ 1.0000e-3 (x/(2N)).',
  },
  prose:
    'With 2 mutant offspring among 1000 total offspring, the per-locus phenotypic mutation rate μ is 0.001 (1.0000e-3).',
} as const;
