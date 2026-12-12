/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Total revenue from price and quantity',
  inputs: {
    solveFor: 'totalRevenue' as const,
    price: 100,
    quantity: 25,
    totalRevenue: null,
  },
  outputs: {
    solvedField: 'totalRevenue',
    price: 100,
    quantity: 25,
    totalRevenue: 2500,
  },
  prose:
    'At a price of 100 and quantity of 25, total revenue is 2,500.',
} as const;
