/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Sales over summed operating assets',
  inputs: {
    cash: 50_000,
    accountsReceivable: 80_000,
    inventory: 120_000,
    prepaidExpenses: 10_000,
    fixedAssets: 240_000,
    sales: 1_000_000,
    currency: 'USD' as const,
  },
  outputs: {
    operatingAssets: 500_000,
    operatingAssetTurnover: 2,
  },
  prose:
    'Cash 50,000 + AR 80,000 + inventory 120,000 + prepaid 10,000 + fixed assets 240,000 equals 500,000 operating assets; with sales 1,000,000 the operating asset turnover is 2×.',
} as const;
