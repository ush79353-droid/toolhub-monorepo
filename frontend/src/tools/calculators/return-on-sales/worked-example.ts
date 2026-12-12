/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'ROS from operating profit and net sales',
  inputs: {
    operatingProfit: 25000,
    netSales: 100000,
  },
  outputs: {
    rosPercent: 25,
  },
  prose:
    'With operating profit of 25,000 and net sales of 100,000, return on sales is 25%.',
} as const;
