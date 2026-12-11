/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Bull call debit spread at target 108',
  inputs: {
    strategy: 'bull-call' as const,
    targetPrice: 108,
    contracts: 1,
    longStrike: 100,
    longPremium: 5,
    shortStrike: 110,
    shortPremium: 2,
  },
  outputs: {
    netKind: 'debit' as const,
    netPerShare: 3,
    netSpreadTotal: 300,
    maxLoss: 300,
    maxProfit: 700,
    breakevenPrice: 103,
    potentialProfit: 500,
  },
  prose:
    'A 1-contract bull call buying the 100 strike at 5 and selling the 110 at 2 is a 3 debit; max loss 300, max profit 700, breakeven 103, and about 500 potential profit at target 108.',
} as const;
