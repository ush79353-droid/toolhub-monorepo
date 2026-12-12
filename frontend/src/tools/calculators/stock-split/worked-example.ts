/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '2-for-1 forward stock split',
  inputs: {
    sharesBefore: 100,
    sharePriceBefore: 50,
    ratioA: 2,
    ratioB: 1,
  },
  outputs: {
    sharesAfter: 200,
    sharePriceAfter: 25,
    portfolioValueBefore: 5000,
    portfolioValueAfter: 5000,
    isForwardSplit: true,
    isReverseSplit: false,
  },
  prose:
    'A 2-for-1 split turns 100 shares at 50 into 200 shares at 25, keeping portfolio value at 5000.',
} as const;
