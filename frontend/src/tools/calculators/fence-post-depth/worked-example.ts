/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '6 ft fence post at default 0.33 ratio',
  inputs: {
    heightM: 1.8288,
    ratio: 0.33,
  },
  outputs: {
    depthM: 0.6035,
    postLengthM: 2.4323,
    ratioUsed: 0.33,
    interpretation:
      'Bury 0.6 m; buy posts about 2.43 m long (ratio 0.33).',
  },
  prose:
    'A 1.8288 m (6 ft) fence at ratio 0.33 needs about 0.6035 m burial depth and a post about 2.4323 m long.',
} as const;
