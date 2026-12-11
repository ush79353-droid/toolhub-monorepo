/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Enterprise value with all financing components',
  inputs: {
    marketCapitalization: 500_000_000,
    minorityInterest: 20_000_000,
    preferredShares: 15_000_000,
    debt: 100_000_000,
    cashAndCashEquivalents: 50_000_000,
  },
  outputs: {
    enterpriseValue: 585000000,
    totalClaims: 635000000,
    netDebt: 50000000,
  },
  prose:
    'With market cap 500,000,000, minority interest 20,000,000, preferred shares 15,000,000, debt 100,000,000, and cash 50,000,000, enterprise value is 585,000,000.',
} as const;
