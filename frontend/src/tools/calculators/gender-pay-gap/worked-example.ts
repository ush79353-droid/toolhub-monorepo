/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Female equivalent salary at a 17% pay gap',
  inputs: {
    maleSalary: 60000,
    gapPercent: 17,
  },
  outputs: {
    equivalentFemaleSalary: 49800,
  },
  prose:
    'At a 17% gender pay gap, a male salary of 60,000 corresponds to an equivalent female salary of 49,800.',
} as const;
