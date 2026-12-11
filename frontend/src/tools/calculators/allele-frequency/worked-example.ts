/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Hardy–Weinberg alleles for 1 in 2500 disease occurrence',
  inputs: {
    occurrence: 2500,
    mode: 'proportion' as const,
  },
  outputs: {
    diseaseFrequency: 0.0004,
    p: 0.98,
    q: 0.02,
    pSquared: 0.9604,
    twoPq: 0.0392,
    qSquared: 0.0004,
    carrierOneIn: 25.5102,
  },
  prose:
    'If disease occurrence is 1 in 2500, Hardy–Weinberg gives q ≈ 0.02, p ≈ 0.98, and carrier frequency 2pq ≈ 0.0392 (about 1 in 26).',
} as const;
