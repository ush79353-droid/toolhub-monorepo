/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Inventory turnover from COGS and average inventory',
  inputs: {
    cogs: 600000,
    averageInventory: 120000,
  },
  outputs: {
    turnover: 5,
  },
  prose:
    'With COGS of 600000 and average inventory of 120000, inventory turnover is 5×.',
} as const;
