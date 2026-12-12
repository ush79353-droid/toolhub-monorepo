/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'x² + 4x + 4 as a perfect square',
  inputs: {
    a: 1,
    b: 4,
    c: 4,
  },
  outputs: {
    isPerfect: true,
    discriminant: 0,
    polynomial: 'x² + 4x + 4',
    factored: '(x + 2)²',
    primaryResult: '(x + 2)²',
  },
  prose: 'The trinomial x² + 4x + 4 is a perfect square and factors as (x + 2)².',
} as const;
