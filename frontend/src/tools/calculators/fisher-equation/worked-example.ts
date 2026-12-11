/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Real rate from 8% nominal and 3% inflation',
  inputs: {
    nominalRate: 8,
    inflationRate: 3,
  },
  outputs: {
    realRate: 4.854368932038833,
    approximateValue: 5,
    display: '4.85%',
  },
  prose:
    'With an 8% nominal rate and 3% inflation, the exact Fisher real rate is 4.854368932038833% (about 4.85%), while the approximation 8 − 3 equals 5%.',
} as const;
