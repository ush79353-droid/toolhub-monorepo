/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Fixed plus variable cost for 100 units',
  inputs: {
    fixedCost: 1000,
    variableCostPerUnit: 5,
    quantity: 100,
    currency: 'USD' as const,
  },
  outputs: {
    method: 'fixed-variable' as const,
    fixedCost: 1000,
    variableCostPerUnit: 5,
    quantity: 100,
    totalCost: 1500,
    costFunction: 'TC(Q) = 1,000.00 + 5.00 × Q',
    formattedTotalCost: '1,500.00',
    shareTotalCost: '$1,500.00',
  },
  prose:
    'With fixed cost $1,000.00 and variable cost $5.00 per unit for quantity 100, total cost is $1,500.00 (TC(Q) = 1,000.00 + 5.00 × Q).',
} as const;
