/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Market cap from share price and shares',
  inputs: {
    sharePrice: 100,
    outstandingShares: 10_000_000,
  },
  outputs: {
    marketCapitalization: 1000000000,
  },
  prose:
    'At a share price of 100 with 10,000,000 outstanding shares, market capitalization is 1,000,000,000.',
} as const;
