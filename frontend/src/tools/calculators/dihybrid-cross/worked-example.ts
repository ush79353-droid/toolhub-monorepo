/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'AaBb × AaBb classic dihybrid',
  inputs: {
    motherA: 'Aa' as const,
    motherB: 'Bb' as const,
    fatherA: 'Aa' as const,
    fatherB: 'Bb' as const,
  },
  outputs: {
    motherGametes: ['AB', 'Ab', 'aB', 'ab'],
    fatherGametes: ['AB', 'Ab', 'aB', 'ab'],
    genotypePercents: {
      AABB: 6.25,
      AABb: 12.5,
      AAbb: 6.25,
      AaBB: 12.5,
      AaBb: 25,
      Aabb: 12.5,
      aaBB: 6.25,
      aaBb: 12.5,
      aabb: 6.25,
    },
    phenotypePercents: {
      'A_B_': 56.25,
      'A_bb': 18.75,
      'aaB_': 18.75,
      aabb: 6.25,
    },
    interpretation: '9 genotypes; percents sum ≈ 100%.',
  },
  prose:
    'AaBb × AaBb yields nine genotypes (AaBb 25%, AABb/AaBB/Aabb/aaBb 12.5% each, AABB/AAbb/aaBB/aabb 6.25% each) and a 56.25% : 18.75% : 18.75% : 6.25% phenotypic ratio.',
} as const;
