/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Standard quick ratio 1.50',
  inputs: {
    cashAndCashEquivalents: 150000,
    marketableSecurities: 50000,
    accountsReceivable: 100000,
    currentLiabilities: 200000,
  },
  outputs: {
    quickAssets: 300000,
    currentLiabilities: 200000,
    quickRatio: 1.5,
  },
  prose:
    'With cash 150,000, marketable securities 50,000, receivables 100,000, and current liabilities 200,000, quick assets are 300,000 and the quick ratio is 1.5.',
} as const;
