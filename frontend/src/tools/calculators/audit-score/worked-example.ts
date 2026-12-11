/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Default low-risk WHO AUDIT total of 2',
  inputs: {
    sex: 'female' as const,
    q1: 1,
    q2: 1,
    q3: 0,
    q4: 0,
    q5: 0,
    q6: 0,
    q7: 0,
    q8: 0,
    q9: 0,
    q10: 0,
  },
  outputs: {
    consumption: 2,
    dependence: 0,
    harm: 0,
    total: 2,
    interpretation:
      'Your overall result is 2 points. You probably do not have an alcohol problem.',
  },
  prose:
    'With consumption items totaling 2 and zero dependence or harm points, the WHO AUDIT total is 2 — probably no alcohol problem.',
} as const;
