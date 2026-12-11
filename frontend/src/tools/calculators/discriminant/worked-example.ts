/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Discriminant of x² − 5x + 6',
  inputs: {
    a: 1,
    b: -5,
    c: 6,
  },
  outputs: {
    discriminant: 1,
  },
  prose:
    'For the quadratic with a = 1, b = −5, and c = 6, the discriminant D = b² − 4ac is 1.',
} as const;
