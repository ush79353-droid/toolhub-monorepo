/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Fund NAV with shares outstanding',
  inputs: {
    totalInvestmentValue: 1500000,
    cashAndCashEquivalents: 250000,
    accountsReceivable: 50000,
    shortTermLiabilities: 50000,
    longTermLiabilities: 20000,
    outstandingShares: 100000,
  },
  outputs: {
    fundAssets: 1800000,
    fundLiabilities: 70000,
    netAssetValue: 1730000,
    navPerShare: 17.3,
  },
  prose:
    'A fund with $1,500,000 investments, $250,000 cash, and $50,000 receivables minus $50,000 short-term and $20,000 long-term liabilities has NAV $1,730,000, or $17.30 per share across 100,000 shares.',
} as const;
