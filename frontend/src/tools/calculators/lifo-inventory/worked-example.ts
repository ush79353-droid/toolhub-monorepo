/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Company Alpha LIFO: sell 18 from two batches',
  inputs: {
    batch1Qty: 10,
    batch1Price: 10,
    batch2Qty: 15,
    batch2Price: 15,
    unitsSold: 18,
  },
  outputs: {
    cogs: 255,
    endingInventory: 70,
    sold1: 3,
    sold2: 15,
  },
  prose:
    'Selling 18 units under LIFO from batches of 10 at 10 and 15 at 15 yields COGS of 255 and ending inventory of 70.',
} as const;
