/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '50 rounds at $100 vs 100 rounds at $150',
  inputs: {
    optionA: { rounds: 50, cost: 100, currency: 'USD' as const },
    optionB: { rounds: 100, cost: 150, currency: 'USD' as const },
  },
  outputs: {
    pricePerRoundA: 2,
    pricePerRoundB: 1.5,
    cheaperOption: 'B' as const,
    savingsPerRound: 0.5,
    savingsPercentage: 33.33333333333333,
  },
  prose:
    'Box A with 50 rounds for 100 (2 per round) costs more than box B with 100 rounds for 150 (1.5 per round); option B saves 0.5 per round (~33.33333333333333%).',
} as const;
