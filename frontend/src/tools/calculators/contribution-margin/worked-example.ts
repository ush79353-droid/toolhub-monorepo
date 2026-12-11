/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Contribution margin and profit',
  inputs: {
    sellingPricePerUnit: 50,
    variableCostPerUnit: 30,
    numberOfUnits: 100,
    fixedCosts: 500,
    currency: 'PKR' as const,
  },
  outputs: {
    contributionMargin: 2000,
    contributionMarginRatioPercent: 40,
    profitGenerated: 1500,
  },
  prose:
    'At a selling price of 50, variable cost of 30, 100 units, and fixed costs of 500, the contribution margin is 2,000 (40%) and profit generated is 1,500.',
} as const;
