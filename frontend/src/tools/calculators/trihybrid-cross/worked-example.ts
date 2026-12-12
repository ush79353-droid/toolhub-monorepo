/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'AaBbCc × AaBbCc heterozygous trihybrid',
  inputs: {
    motherA: 'Aa' as const,
    motherB: 'Bb' as const,
    motherC: 'Cc' as const,
    fatherA: 'Aa' as const,
    fatherB: 'Bb' as const,
    fatherC: 'Cc' as const,
  },
  outputs: {
    genotypeCount: 27,
    dominantPhenotypePercent: 42.1875,
    interpretation: '27 genotypes across 64 cells; percents sum ≈ 100%.',
  },
  prose:
    'An AaBbCc × AaBbCc trihybrid cross yields 27 genotypes across 64 cells, and the A_B_C_ phenotype appears in 42.1875% of offspring.',
} as const;
