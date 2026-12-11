/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'EBITDA margin from EBITDA and revenues',
  inputs: {
    ebitda: 25000,
    totalRevenues: 100000,
  },
  outputs: {
    margin: 25,
    display: '25.00',
  },
  prose:
    'With EBITDA of 25,000 and total revenues of 100,000, the EBITDA margin is 25.00%.',
} as const;
