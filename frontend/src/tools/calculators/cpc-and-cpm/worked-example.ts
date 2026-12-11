/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10,000 impressions at CPC 20 and 5% CTR',
  inputs: {
    impressions: 10000,
    cpc: 20,
    ctr: 5,
  },
  outputs: {
    clicks: 500,
    totalCost: 10000,
    cpm: 1000,
    inconsistent: false,
  },
  prose:
    'With 10,000 impressions, a CPC of 20, and a 5% CTR, you get 500 clicks, a total cost of 10,000, and a CPM of 1,000.',
} as const;
