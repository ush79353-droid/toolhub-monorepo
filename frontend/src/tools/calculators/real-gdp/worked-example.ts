/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Real GDP from nominal GDP and deflator',
  inputs: {
    nominalGDP: 25000,
    gdpDeflator: 125,
  },
  outputs: {
    realGDP: 20000,
  },
  prose:
    'With nominal GDP of 25,000 and a GDP deflator of 125, real GDP is 20,000.',
} as const;
