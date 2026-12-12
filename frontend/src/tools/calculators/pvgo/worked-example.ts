/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'PVGO from earnings, shares, price, and cost of equity',
  inputs: {
    earnings: 1_000_000,
    sharesOutstanding: 100_000,
    sharePrice: 150,
    costOfEquityPercent: 10,
    currency: 'PKR' as const,
  },
  outputs: {
    eps: 10,
    pvgo: 50,
    epsDisplay: '10.00',
    pvgoDisplay: '50.00',
  },
  prose:
    'With earnings of 1,000,000 on 100,000 shares (EPS 10.00), a share price of 150, and 10% cost of equity, PVGO is 50.00.',
} as const;
