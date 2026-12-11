/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'AFN from asset, liability, and retained-earnings changes',
  inputs: {
    changeInAssets: 100000,
    changeInLiabilities: 30000,
    changeInRetainedEarnings: 20000,
    currency: 'USD',
  },
  outputs: {
    additionalFundsNeeded: 50000,
    currency: 'USD',
  },
  prose:
    'With a $100,000 rise in assets, $30,000 in liabilities, and $20,000 in retained earnings, additional funds needed are $50,000.',
} as const;
