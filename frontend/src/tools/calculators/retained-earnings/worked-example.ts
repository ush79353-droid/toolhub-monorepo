/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Company Alpha 30% payout',
  inputs: {
    earnings: 1_000_000,
    dividendPayoutRatio: 30,
    sharesOutstanding: 50_000,
  },
  outputs: {
    dividendsDistributed: 300_000,
    retainedEarnings: 700_000,
    retainedEarningsPerShare: 14,
    retentionRatioPercent: 70,
  },
  prose:
    'With $1,000,000 earnings, a 30% payout, and 50,000 shares, dividends are $300,000, retained earnings $700,000 (70% retention), and REPS $14.',
} as const;
