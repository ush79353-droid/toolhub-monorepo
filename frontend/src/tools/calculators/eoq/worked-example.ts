/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Classical EOQ for 50,000 annual demand',
  inputs: {
    demand: 50000,
    orderCost: 10,
    holdingCostPerUnit: 4,
  },
  outputs: {
    economicOrderQuantity: 500,
    annualOrderingCost: 1000,
    annualHoldingCost: 1000,
    totalAnnualVariableCost: 2000,
    ordersPerYear: 100,
  },
  prose:
    'With yearly demand 50,000, order cost 10, and holding cost 4 per unit, the economic order quantity is 500 units, with total annual variable inventory cost 2,000.',
} as const;
