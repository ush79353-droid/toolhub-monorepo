/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Company dividend payout ratio',
  inputs: {
    totalDividends: 40000,
    netIncome: 100000,
  },
  outputs: {
    payoutRatioPercent: 40,
  },
  prose:
    'With total dividends of 40000 and net income of 100000, the company dividend payout ratio is 40%.',
} as const;
