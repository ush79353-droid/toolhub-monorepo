/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '25% net profit margin',
  inputs: {
    netProfit: 25000,
    totalRevenues: 100000,
  },
  outputs: {
    marginPercent: 25,
  },
  prose:
    'With net profit of $25,000 on total revenues of $100,000, the net profit margin is 25%.',
} as const;
