/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'FMV minus renovation, discount, and profit',
  inputs: {
    fairMarketValue: 300_000,
    renovationCost: 20_000,
    discountAmount: 10_000,
    desiredProfit: 30_000,
  },
  outputs: {
    rawOfferAmount: 240_000,
    totalDeductions: 60_000,
    offerToValuePercentage: 80,
    status: 'valid' as const,
  },
  prose:
    'With fair market value 300,000, renovation 20,000, discount 10,000, and desired profit 30,000, total deductions are 60,000 and the offer is 240,000 (80% of FMV).',
} as const;