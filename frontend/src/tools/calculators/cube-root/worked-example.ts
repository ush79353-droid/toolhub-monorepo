/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Cube root of a perfect cube',
  inputs: {
    x: 8,
  },
  outputs: {
    root: 2,
    formattedRoot: '2',
    isPerfectCube: true,
    primaryResult: '∛8 = 2',
  },
  prose: 'The cube root of 8 is 2, since 2 × 2 × 2 = 8.',
} as const;
