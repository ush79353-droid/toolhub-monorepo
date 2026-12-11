/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Three-factor DuPont with 30% ROE',
  inputs: {
    sales: 1000000,
    netIncome: 120000,
    totalAssets: 800000,
    totalEquity: 400000,
  },
  outputs: {
    netProfitMargin: 0.12,
    totalAssetTurnover: 1.25,
    financialLeverage: 2,
    returnOnEquity: 0.3,
    directRoe: 0.3,
    negativeEquity: false,
    npmDisplay: '12.00',
    tatDisplay: '1.25',
    flDisplay: '2.00',
    roeDisplay: '30.00',
  },
  prose:
    'With sales of 1000000, net income 120000, assets 800000, and equity 400000, DuPont gives a 12% net profit margin, 1.25× asset turnover, 2× leverage, and 30% ROE.',
} as const;
