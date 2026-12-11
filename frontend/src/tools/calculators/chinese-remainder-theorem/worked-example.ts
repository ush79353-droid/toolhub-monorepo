/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Classical CRT with two pairwise-coprime moduli',
  inputs: {
    congruences: [
      { a: 2, m: 3 },
      { a: 3, m: 5 },
    ],
  },
  outputs: {
    method: 'classical',
    compatible: true,
    solution: '8',
    modulus: '15',
    primaryResult: 'x ≡ 8 (mod 15)',
    generalSolution: 'x = 8 + 15k, k ∈ ℤ',
    pairwiseCoprime: true,
    congruenceCount: 2,
  },
  prose:
    'For x ≡ 2 (mod 3) and x ≡ 3 (mod 5), the classical CRT solution is x ≡ 8 (mod 15).',
} as const;
