/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 101.325 kPa to atmospheres',
  inputs: {
    kilopascals: 101.325,
  },
  outputs: {
    atm: 1,
  },
  prose:
    '101.325 kPa converts to 1 atmosphere.',
} as const;
