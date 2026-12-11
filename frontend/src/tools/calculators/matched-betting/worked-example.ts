/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Qualifying bet lay stake',
  inputs: {
    betType: 'qualifying' as const,
    currency: 'GBP' as const,
    stake: 10,
    backOdds: 2,
    layOdds: 2.1,
    commission: 0.02,
  },
  outputs: {
    layStake: 9.615384615384615,
    layLiability: 10.576923076923077,
    matchedValue: 0.5769230769230766,
    outcomeBackWins: -0.5769230769230766,
    outcomeBackLoses: -0.5769230769230766,
    outcomesBalanced: true,
  },
  prose:
    'A qualifying £10 back at 2.00 laid at 2.10 with 2% commission needs a lay stake of 9.615384615384615 and a qualifying loss of 0.5769230769230766.',
} as const;
