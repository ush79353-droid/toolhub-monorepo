/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Price to cash flow from CFPS',
  inputs: {
    cashFlow: 10000000,
    sharesOutstanding: 1000000,
    pricePerShare: 150,
  },
  outputs: {
    cashFlowPerShare: 10,
    priceToCashFlowRatio: 15,
    ratioUndefined: false,
  },
  prose:
    'With cash flow 10000000, 1000000 shares outstanding, and price per share 150, cash flow per share is 10 and the price-to-cash-flow ratio is 15.',
} as const;
