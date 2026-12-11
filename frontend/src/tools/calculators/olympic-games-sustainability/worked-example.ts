/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Barcelona 1992 sustainability scores',
  inputs: {
    gamesId: 'barcelona-1992',
  },
  outputs: {
    gamesName: 'Barcelona 1992',
    season: 'summer',
    ecologicalScore: 73.33,
    socialScore: 60,
    economicalScore: 33.33,
    totalScore: 55.56,
    rank: 2,
    zone: 'yellow',
  },
  prose:
    'Barcelona 1992 scores 73.33 ecological, 60 social, and 33.33 economical for a total sustainability score of 55.56 (rank 2, yellow zone).',
} as const;
