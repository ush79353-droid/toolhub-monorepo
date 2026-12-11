/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'CTR from impressions and clicks',
  inputs: {
    impressions: 10000,
    clicks: 250,
  },
  outputs: {
    ctrPercent: 2.5,
    formattedRate: '2.5',
  },
  prose:
    'With 10,000 impressions and 250 clicks, the click-through rate is 2.5%.',
} as const;
