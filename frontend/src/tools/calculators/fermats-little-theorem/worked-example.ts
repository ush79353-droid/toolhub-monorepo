/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Fermat check for a=2, p=5',
  inputs: {
    a: 2,
    p: 5,
  },
  outputs: {
    a: '2',
    p: '5',
    exponent: '4',
    powPm1: '1',
    powP: '2',
    aModP: '2',
    inverse: '3',
    standardHolds: true,
    generalHolds: true,
    primaryResult: '2^4 ≡ 1 (mod 5)',
    verifiedBadge: 'verified' as const,
    explanation:
      'Since p is prime and gcd(a,p)=1, Fermat’s Little Theorem holds: 2^4 ≡ 1 (mod 5).',
  },
  prose:
    'For a = 2 and prime p = 5, Fermat’s Little Theorem gives 2^4 ≡ 1 (mod 5), with modular inverse 3.',
} as const;
