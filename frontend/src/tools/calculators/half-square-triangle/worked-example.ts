/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Square diagonal of a 4-inch side',
  inputs: {
    side: 4,
  },
  outputs: {
    diagonal: 5.656854249492381,
  },
  prose:
    'A square with side length 4 inches has a diagonal of 5.656854249492381 inches.',
} as const;
