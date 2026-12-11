/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '100 divided by 5',
  inputs: {
    a: 100,
    b: 5,
    precision: 6,
  },
  outputs: {
    value: 20,
    repeating: false,
    exact: true,
  },
  prose: '100 ÷ 5 equals exactly 20.',
} as const;
