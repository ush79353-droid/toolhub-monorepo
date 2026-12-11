/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'CAGR from 10,000 to 15,000 over 5 periods',
  inputs: {
    initialValue: 10000,
    finalValue: 15000,
    periods: 5,
  },
  outputs: {
    cagrPercent: 8.447177119769854,
  },
  prose:
    'Growing from 10,000 to 15,000 over 5 periods is a CAGR of 8.447177119769854%.',
} as const;
