/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'FTND screenshot defaults',
  inputs: {
    smoker: 'yes' as const,
    timeToFirst: 'after60' as const,
    difficultForbidden: 'no' as const,
    hateMost: 'allOthers' as const,
    cigarettesPerDay: 'le10' as const,
    moreInMorning: 'no' as const,
    smokeWhenIll: 'no' as const,
  },
  outputs: {
    totalScore: 0,
    level: 'very_low',
    interpretation:
      'You likely have a very low level of dependence on nicotine.',
  },
  prose:
    'With FTND answers that score 0 points, the total is 0 and dependence is very low.',
} as const;
