/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Standard REIT FFO from NI, D&A, gains, and losses',
  inputs: {
    netIncome: 500000,
    depreciationAmortization: 150000,
    gainsFromPropertySales: 125000,
    lossesFromPropertySales: 50000,
  },
  outputs: {
    ffo: 575000,
  },
  prose:
    'With net income 500000, depreciation and amortization 150000, gains from property sales 125000, and losses from property sales 50000, standard FFO is 575000.',
} as const;
