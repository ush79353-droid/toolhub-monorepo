/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Ending inventory from starting, purchases, and COGS',
  inputs: {
    startingInventory: 25000,
    netPurchases: 35000,
    cogs: 45000,
  },
  outputs: {
    endingInventory: 15000,
    averageInventory: 20000,
    inventoryTurnover: 2.25,
  },
  prose:
    'Starting inventory of 25,000 plus net purchases of 35,000 minus COGS of 45,000 leaves ending inventory of 15,000 (average 20,000; turnover 2.25).',
} as const;
