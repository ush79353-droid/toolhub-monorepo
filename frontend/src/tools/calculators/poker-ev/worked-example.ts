/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Positive EV with 60% win chance',
  inputs: {
    winChancePercent: 60,
    winProfit: 500,
    loseChancePercent: 40,
    loseAmount: 200,
  },
  outputs: {
    winContribution: 300,
    loseContribution: 80,
    expectedValue: 220,
    status: 'positive',
  },
  prose:
    'A 60% chance to win 500 and a 40% chance to lose 200 has expected value 220 (positive EV).',
} as const;
