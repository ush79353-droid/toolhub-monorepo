/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Three-firm market shares 40%, 35%, 25%',
  inputs: {
    shares: [40, 35, 25] as const,
  },
  outputs: {
    shareTotal: 100,
    hhi: 3450,
    firmCount: 3,
    coversPartialMarket: false,
    formattedHhi: '3,450',
    formattedShareTotal: '100',
  },
  prose:
    'Market shares of 40%, 35%, and 25% give an HHI of 3,450 for three firms covering 100% of the market.',
} as const;
