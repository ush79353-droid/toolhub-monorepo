/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'FOIL product of two binomials',
  inputs: {
    a1: 3,
    b1: -2,
    a2: 1,
    b2: 5,
  },
  outputs: {
    c1: 3,
    c2: 13,
    c3: -10,
    polynomial: '3x² + 13x − 10',
    productDisplay: '(3x − 2)(x + 5)',
  },
  prose:
    '(3x − 2)(x + 5) expands to 3x² + 13x − 10.',
} as const;
