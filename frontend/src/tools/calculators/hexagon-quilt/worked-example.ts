/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Regular hexagon area with side 5',
  inputs: {
    sideCm: 5,
  },
  outputs: {
    areaCm2: 64.9519052838329,
  },
  prose:
    'A regular hexagon with side length 5 cm has an area of 64.9519052838329 cm².',
} as const;
