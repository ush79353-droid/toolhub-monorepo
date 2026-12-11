/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Two-year impact factor from citations and publications',
  inputs: {
    citations: 98,
    previousYearPubs: 36,
    twoYearsBeforePubs: 38,
  },
  outputs: {
    totalCitable: 74,
    impactFactor: 1.3243243243243243,
    impactFactorDisplay: '1.324',
  },
  prose:
    'With 98 citations and 74 total citable publications (36 from the previous year plus 38 from two years before), the impact factor is 1.324.',
} as const;
