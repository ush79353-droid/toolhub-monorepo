/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Add two quaternions',
  inputs: {
    q1: { a: 1, b: 2, c: 3, d: 4 },
    q2: { a: 2, b: 1, c: -1, d: 3 },
  },
  outputs: {
    a: 3,
    b: 3,
    c: 2,
    d: 7,
    formatted: '3 + 3i + 2j + 7k',
  },
  prose:
    'Adding quaternions (1 + 2i + 3j + 4k) and (2 + i − j + 3k) yields 3 + 3i + 2j + 7k.',
} as const;
