/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Pocket aces vs one random opponent on the river',
  inputs: {
    hero: ['As', 'Ad'] as const,
    board: ['2c', '7d', '9h', 'Jh', 'Kc'] as const,
    opponentCount: 1,
    setOpponentCards: false,
    exactThreshold: 100000,
  },
  outputs: {
    method: 'exact' as const,
    trials: 990,
    winPercent: 86.06060606060606,
    tiePercent: 0.10101010101010101,
    losePercent: 13.83838383838384,
    equityPercent: 86.11111111111111,
    approximate: false,
  },
  prose:
    'With As Ad on a 2c-7d-9h-Jh-Kc board versus one random opponent, exact enumeration of 990 hole combinations yields about 86.06% win, 0.10% tie, and 86.11% equity.',
} as const;
