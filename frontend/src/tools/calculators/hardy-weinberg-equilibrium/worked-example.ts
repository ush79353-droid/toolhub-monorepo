/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Two-allele genotypes p=0.6, q=0.4',
  inputs: {
    mode: 'genotypes',
    alleleCount: 2,
    frequencies: [0.6, 0.4],
  },
  outputs: {
    pp: 0.36,
    pq: 0.48,
    qq: 0.16,
  },
  prose:
    'With allele frequencies p=0.6 and q=0.4, Hardy–Weinberg genotype frequencies are pp=0.36, pq=0.48, and qq=0.16.',
} as const;
