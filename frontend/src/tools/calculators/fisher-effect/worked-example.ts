/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Real rate from 5% nominal and 2% inflation',
  inputs: {
    nominalRate: 5,
    expectedInflation: 2,
  },
  outputs: {
    realRate: 2.941176470588247,
    approximateValue: 3,
    display: '2.94%',
  },
  prose:
    'With a 5% nominal rate and 2% expected inflation, the exact real rate is 2.941176470588247% (about 2.94%), while the approximation 5 − 2 equals 3%.',
} as const;
