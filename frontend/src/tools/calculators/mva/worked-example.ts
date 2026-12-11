/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Market value added from share price',
  inputs: {
    currentSharePrice: 150,
    sharesOutstanding: 10000,
    capitalInvested: 1000000,
    currency: 'PKR' as const,
  },
  outputs: {
    currentMarketValue: 1500000,
    mva: 500000,
    currentMarketValueDisplay: '1,500,000.00',
    mvaDisplay: '500,000.00',
  },
  prose:
    'At a share price of 150 with 10,000 shares outstanding and 1,000,000 capital invested, current market value is 1,500,000.00 and MVA is 500,000.00.',
} as const;
