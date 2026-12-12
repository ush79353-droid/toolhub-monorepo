/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'P/E from price and EPS',
  inputs: {
    pricePerShare: 120,
    earningsPerShare: 10,
  },
  outputs: {
    peRatio: 12,
    status: 'valid',
  },
  prose:
    'A share priced at 120 with earnings per share of 10 has a P/E ratio of 12×.',
} as const;
