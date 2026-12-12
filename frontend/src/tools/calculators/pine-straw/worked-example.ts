/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10×20 ft bed at 40 ft² per bale',
  inputs: {
    lengthFt: 10,
    widthFt: 20,
    coverageSqFtPerBale: 40,
  },
  outputs: {
    areaSqFt: 200,
    balesNeeded: 5,
  },
  prose:
    'A 10×20 ft bed is 200 ft² and needs 5 bales at 40 ft² per bale.',
} as const;
