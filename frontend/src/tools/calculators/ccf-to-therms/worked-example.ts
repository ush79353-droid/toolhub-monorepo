/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1 CCF to therms at factor 1.038',
  inputs: {
    ccf: 1,
    factor: 1.038,
  },
  outputs: {
    therms: 1.038,
  },
  prose:
    '1 CCF at a conversion factor of 1.038 therms per CCF equals 1.038 therms.',
} as const;
