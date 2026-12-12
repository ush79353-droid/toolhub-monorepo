/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Standard array point buy for a Human',
  inputs: {
    budget: 27,
    minScore: 8,
    maxScore: 15,
    raceId: 'human',
    scores: {
      str: 15,
      dex: 14,
      con: 13,
      int: 10,
      wis: 10,
      cha: 8,
    },
  },
  outputs: {
    pointsSpent: 25,
    remaining: 2,
    overBudget: false,
    finals: {
      str: 16,
      dex: 15,
      con: 14,
      int: 11,
      wis: 11,
      cha: 9,
    },
  },
  prose:
    'Buying 15/14/13/10/10/8 costs 25 of 27 points (2 remaining); a Human (+1 all) finishes at 16/15/14/11/11/9.',
} as const;
