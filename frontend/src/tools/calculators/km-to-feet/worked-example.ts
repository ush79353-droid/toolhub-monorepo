/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 0.001 kilometers to feet',
  inputs: {
    kilometers: 0.001,
  },
  outputs: {
    feet: 3.280839895013123,
  },
  prose:
    '0.001 kilometers converts to 3.280839895013123 feet.',
} as const;
