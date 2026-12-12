/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '2M investment for 20% equity',
  inputs: {
    investment: 2000000,
    equity: 20,
  },
  outputs: {
    postMoney: 10000000,
    preMoney: 8000000,
  },
  prose:
    'A 2,000,000 investment for 20% equity implies a 10,000,000 post-money and 8,000,000 pre-money valuation.',
} as const;
