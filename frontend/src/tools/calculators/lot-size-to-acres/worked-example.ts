/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One acre from square feet',
  inputs: {
    squareFeet: 43560,
  },
  outputs: {
    acres: 1,
  },
  prose:
    'A lot of 43,560 square feet equals 1 acre.',
} as const;
