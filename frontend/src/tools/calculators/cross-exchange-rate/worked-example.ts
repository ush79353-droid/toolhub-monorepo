/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Cross rate from A/C and B/C',
  inputs: {
    rateAC: '1.10',
    rateBC: '1.25',
  },
  outputs: {
    rateAC: 1.1,
    rateCA: 0.9090909090909091,
    rateBC: 1.25,
    rateCB: 0.8,
    crossAB: 0.8800000000000001,
    crossBA: 1.1363636363636362,
    formattedAB: '0.88',
    formattedBA: '1.136364',
    pairASource: 'AC' as const,
    pairBSource: 'BC' as const,
  },
  prose:
    'With A/C = 1.10 and B/C = 1.25, the cross rate A/B is 0.88 (and B/A is 1.136364).',
} as const;
