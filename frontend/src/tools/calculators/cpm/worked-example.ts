/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'CPM from total cost and impressions',
  inputs: {
    totalCost: 5000,
    impressions: 100000,
  },
  outputs: {
    totalCost: 5000,
    impressions: 100000,
    cpm: 50,
    inconsistent: false,
  },
  prose:
    'A campaign costing 5000 with 100000 impressions has a CPM of 50.',
} as const;
