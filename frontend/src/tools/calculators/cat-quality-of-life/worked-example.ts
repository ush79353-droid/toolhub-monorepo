/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'HHHHHMM quality of life all domains at 10',
  inputs: {
    hurt: 10,
    hunger: 10,
    hydration: 10,
    hygiene: 10,
    happiness: 10,
    mobility: 10,
    moreGoodDays: 10,
  },
  outputs: {
    total: 70,
    band: 'excellent',
    bandLabel: 'Excellent (purrfect) result',
    interpretation:
      'Score of 70 is an excellent result on this scale — still confirm comfort plans with your veterinarian.',
  },
  prose:
    'Scoring all seven HHHHHMM domains at 10 yields a total of 70 (excellent / purrfect).',
} as const;
