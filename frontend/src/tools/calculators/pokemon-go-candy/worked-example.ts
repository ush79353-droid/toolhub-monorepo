/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Twelve-candy evolutions with 120 candy',
  inputs: {
    candyRequired: 12,
    candyAvailable: 120,
    luckyEgg: false,
  },
  outputs: {
    evolutions: 10,
    candyConsumed: 120,
    remainingCandy: 0,
    xpPerEvolution: 500,
    totalXp: 5000,
  },
  prose:
    'With 120 candy and 12 candy per evolution (no Lucky Egg), you can evolve 10 times for 5,000 XP and 0 candy left.',
} as const;
