/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'GDP deflator from nominal and real GDP',
  inputs: {
    nominalGdp: 25,
    realGdp: 20,
  },
  outputs: {
    deflator: 125,
  },
  prose:
    'With nominal GDP of 25 and real GDP of 20, the GDP deflator is 125.',
} as const;
