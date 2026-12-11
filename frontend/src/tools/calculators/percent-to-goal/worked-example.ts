/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Progress toward a savings goal',
  inputs: {
    progress: 8500,
    goal: 15500,
  },
  outputs: {
    percentToGoal: 54.83870967741935,
    remainingAmount: 7000,
    remainingPercentage: 45.16129032258065,
    formattedPrimary: '54.84',
  },
  prose:
    'With progress of 8500 toward a goal of 15500, you are 54.83870967741935% of the way there (54.84% displayed), with 7000 remaining (45.16129032258065%).',
} as const;
