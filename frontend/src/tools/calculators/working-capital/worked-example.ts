/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Working capital from current assets and liabilities',
  inputs: {
    currentAssets: 300_000,
    currentLiabilities: 150_000,
  },
  outputs: {
    workingCapital: 150_000,
    workingCapitalRatio: 2,
  },
  prose:
    'With current assets of 300000 and current liabilities of 150000, working capital is 150000 and the working capital ratio is 2.',
} as const;