/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'EV to sales from market cap, debt, and cash',
  inputs: {
    marketCap: 1000000,
    totalDebt: 200000,
    minorityInterest: 0,
    preferredShares: 0,
    cash: 50000,
    sales: 500000,
  },
  outputs: {
    enterpriseValue: 1150000,
    evToSales: 2.3,
    ratioUndefined: false,
  },
  prose:
    'With market cap 1,000,000, total debt 200,000, cash 50,000, and sales 500,000, enterprise value is 1,150,000 and EV to sales is 2.3.',
} as const;
