/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'High-low cost split at 700 units',
  inputs: {
    highCost: 30000,
    highVolume: 1000,
    lowCost: 18000,
    lowVolume: 400,
    unitsX: 700,
    currency: 'PKR' as const,
  },
  outputs: {
    variableCostPerUnit: 20,
    totalFixedCost: 10000,
    totalCost: 24000,
    variableDisplay: '20.00',
    fixedDisplay: '10,000.00',
    totalDisplay: '24,000.00',
  },
  prose:
    'With a high cost of 30,000 at 1,000 units and a low cost of 18,000 at 400 units, variable cost is 20 per unit, fixed cost is 10,000, and total cost at 700 units is 24,000.',
} as const;
