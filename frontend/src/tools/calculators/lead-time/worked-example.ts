/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Manufacturing lead time in days',
  inputs: {
    preProductionSeconds: 259200,
    productionSeconds: 691200,
    postProductionSeconds: 172800,
  },
  outputs: {
    totalSeconds: 1123200,
    days: 13,
  },
  prose:
    'Pre-production 3 days, production 8 days, and post-production 2 days total 13 days (1,123,200 seconds) of manufacturing lead time.',
} as const;
