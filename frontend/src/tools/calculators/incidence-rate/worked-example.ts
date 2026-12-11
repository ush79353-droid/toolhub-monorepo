/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10 new cases in 10,000 people per 100,000',
  inputs: {
    cases: 10,
    population: 10000,
    targetPopulation: null,
    scaleK: '100000' as const,
    differentPopulation: false,
  },
  outputs: {
    ratePerK: 100,
    expectedCases: null,
    unavailableReason: null,
  },
  prose:
    'With 10 new cases among 10,000 people at risk, the cumulative incidence is 100 per 100,000 people.',
} as const;
