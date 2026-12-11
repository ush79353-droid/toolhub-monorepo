/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'COGS from inventory and purchases',
  inputs: {
    beginningInventory: 50000,
    purchases: 30000,
    endingInventory: 20000,
    currency: 'PKR',
  },
  outputs: {
    beginningInventory: 50000,
    purchases: 30000,
    endingInventory: 20000,
    cogs: 60000,
    currency: 'PKR',
    cogsDisplay: '60,000.00',
  },
  prose:
    'With beginning inventory of 50,000, purchases of 30,000, and ending inventory of 20,000, COGS is 60,000.00 PKR.',
} as const;
