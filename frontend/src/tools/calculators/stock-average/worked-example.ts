/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Weighted average of two stock purchases',
  inputs: {
    firstBuyShares: 100,
    firstBuyPrice: 50,
    secondBuyShares: 50,
    secondBuyPrice: 60,
    currentPrice: 55,
  },
  outputs: {
    totalShares: 150,
    totalCost: 8000,
    averagePrice: 53.333333333333336,
    marketValue: 8250,
    profitLoss: 250,
    returnPercent: 3.125,
  },
  prose:
    'Buying 100 shares at 50 and 50 shares at 60 yields an average purchase price of 53.333333, and at a market price of 55 the position shows a 250 profit (3.125% return).',
} as const;
