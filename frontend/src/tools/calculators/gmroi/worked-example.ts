/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'GMROI from inventory and gross profit',
  inputs: {
    startingInventory: 50000,
    finalInventory: 30000,
    averageInventory: 40000,
    grossProfit: 60000,
    currency: 'PKR' as const,
  },
  outputs: {
    gmroi: 1.5,
    gmroiPercent: 150,
    averageDisplay: '40,000.00',
    gmroiDisplay: '1.50',
    gmroiPercentDisplay: '150',
  },
  prose:
    'With average inventory cost 40,000 and gross profit 60,000, GMROI is 1.50 (150%).',
} as const;
