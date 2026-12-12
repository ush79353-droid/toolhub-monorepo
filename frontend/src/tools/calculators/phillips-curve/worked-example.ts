/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Traditional wage growth from unemployment change',
  inputs: {
    trendWageGrowth: 4,
    unemploymentChange: 1,
    sensitivity: 0.5,
  },
  outputs: {
    wageGrowth: 3.5,
  },
  prose:
    'With trend wage growth 4%, an unemployment rise of 1 percentage point, and sensitivity 0.5, traditional Phillips wage growth is 3.5%.',
} as const;
