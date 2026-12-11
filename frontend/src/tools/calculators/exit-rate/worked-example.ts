/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Exit rate from pageviews and exits',
  inputs: {
    pageviews: 1000,
    exits: 250,
  },
  outputs: {
    exitRatePercent: 25,
    formattedRate: '25',
  },
  prose:
    'With 250 exits out of 1,000 pageviews, the exit rate is 25%.',
} as const;
