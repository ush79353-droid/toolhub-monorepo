/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Unit profit with a 10% discount',
  inputs: {
    cost: 100,
    costPer: 1,
    price: 150,
    pricePer: 1,
    quantity: 10,
    discountPercent: 10,
  },
  outputs: {
    unitCost: 100,
    unitPrice: 150,
    totalCost: 1000,
    revenue: 1350,
    totalProfit: 350,
  },
  prose:
    'Buying at 100 per unit and selling 10 units at 150 with a 10% discount yields revenue of 1,350, total cost of 1,000, and total profit of 350.',
} as const;
