/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Current ratio from assets and liabilities',
  inputs: {
    currentAssets: 400000,
    currentLiabilities: 200000,
  },
  outputs: {
    currentRatio: 2,
  },
  prose:
    'With current assets of 400000 and current liabilities of 200000, the current ratio is 2.',
} as const;
