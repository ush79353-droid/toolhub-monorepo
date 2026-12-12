/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Total revenue growth from 100 to 120',
  inputs: {
    initialRevenue: 100,
    finalRevenue: 120,
  },
  outputs: {
    totalGrowthPercent: 20,
  },
  prose:
    'When initial revenue is 100 and final revenue is 120, total revenue growth is 20%.',
} as const;
