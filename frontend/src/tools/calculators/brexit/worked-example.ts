/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One pre-2020 week plus one post-2020 week with £1m government add-on',
  inputs: {
    sinceMs: 1577232000000,
    tillMs: 1578441600000,
    currentWeeklyLossGbp: 1346153846,
    governmentSpendingGbp: 1000000,
  },
  outputs: {
    pre2020LossGbp: 440000000,
    post2020LossGbp: 1346153846,
    costSoFarGbp: 1787153846,
    franceRubbishEquiv: 0.000039722668751605766,
    explanation:
      'Illustrative cost so far £1,787,153,846 over ~0.04 years: government add-on £1,000,000 + pre-2020 GDP-loss estimate £440,000,000 + post-2020 GDP-loss estimate £1,346,153,846.',
  },
  prose:
    'Over one week before and one week after 1 Jan 2020, with a £1,000,000 government add-on and the default post-2020 weekly loss rate, illustrative cost so far is £1,787,153,846.',
} as const;
