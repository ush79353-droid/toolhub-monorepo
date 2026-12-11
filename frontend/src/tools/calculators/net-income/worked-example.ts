/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Company Alpha net income and margin',
  inputs: {
    revenue: 500000,
    costOfSales: 200000,
    operatingExpenses: 100000,
    interest: 20000,
    taxRatePercent: 25,
  },
  outputs: {
    grossProfit: 300000,
    operatingIncome: 200000,
    earningsBeforeTax: 180000,
    totalTaxes: 45000,
    netIncome: 135000,
    netProfitMargin: 27,
  },
  prose:
    'With revenue of 500,000, cost of sales 200,000, operating expenses 100,000, interest 20,000, and a 25% tax rate, net income is 135,000 (27% net profit margin).',
} as const;
