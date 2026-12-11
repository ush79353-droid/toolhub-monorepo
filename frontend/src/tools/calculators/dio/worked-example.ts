/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Annual DIO from starting and ending inventory',
  inputs: {
    startingInventory: 500000,
    endingInventory: 750000,
    costOfGoodsSold: 6000000,
    accountingPeriodDays: 365,
  },
  outputs: {
    averageInventory: 625000,
    daysInventoryOutstanding: 38.020833333333336,
    inventoryTurnover: 9.6,
    formattedDays: '38.02',
    formattedTurnover: '9.60',
  },
  prose:
    'With starting inventory 500,000 and ending inventory 750,000 (average 625,000), COGS 6,000,000 over 365 days gives DIO 38.02 days and turnover 9.60.',
} as const;
