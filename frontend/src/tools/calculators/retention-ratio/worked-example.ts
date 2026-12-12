/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Net income 1,000,000 with 350,000 dividends',
  inputs: {
    netIncome: 1_000_000,
    dividendsPaid: 350_000,
  },
  outputs: {
    retainedEarnings: 650_000,
    retentionRatioPercent: 65,
    dividendPayoutRatio: 0.35,
    status: 'valid',
  },
  prose:
    'With net income of 1,000,000 and dividends of 350,000, retained earnings are 650,000 and the retention ratio is 65%.',
} as const;
