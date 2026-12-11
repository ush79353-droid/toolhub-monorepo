/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'C(5, 2) combinations',
  inputs: {
    n: 5,
    k: 2,
  },
  outputs: {
    value: '10',
    formatted: '10',
    expression: 'C(5, 2) = 10',
  },
  prose:
    'C(5, 2) equals 10 — there are 10 ways to choose 2 items from 5.',
} as const;
