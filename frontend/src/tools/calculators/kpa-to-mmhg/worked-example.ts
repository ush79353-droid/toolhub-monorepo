/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 101.325 kPa to mmHg',
  inputs: {
    kilopascals: 101.325,
  },
  outputs: {
    mmHg: 760,
  },
  prose:
    '101.325 kPa converts to 760 mmHg.',
} as const;
