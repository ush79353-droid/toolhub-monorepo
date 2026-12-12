/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'PERT estimate for 5 / 6 / 9 day activity',
  inputs: {
    optimisticDays: 5,
    mostProbableDays: 6,
    pessimisticDays: 9,
    desiredDays: 7,
    displayUnit: 'days' as const,
  },
  outputs: {
    teDisplay: 6.333333333333333,
    sdDisplay: 0.6666666666666666,
    teLabel: '6.33 days',
    sdLabel: '0.67 days',
    zScore: 1,
    probability: 0.8413447361676363,
    probabilityLabel: '84.13%',
  },
  prose:
    'With optimistic 5, most probable 6, and pessimistic 9 days, PERT TE is 6.33 days (SD 0.67 days); finishing in 7 days has Z = 1.00 and about 84.13% probability.',
} as const;
