/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'P/S from sales, shares, and price',
  inputs: {
    sales: 10_000_000,
    sharesOutstanding: 1_000_000,
    pricePerShare: 50,
  },
  outputs: {
    salesPerShare: 10,
    priceToSalesRatio: 5,
    ratioUndefined: false,
  },
  prose:
    'With 10,000,000 in sales, 1,000,000 shares outstanding, and a price of 50 per share, sales per share are 10 and the price-to-sales ratio is 5.',
} as const;