/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Attrition from start, end, and departures',
  inputs: {
    start: 100,
    end: 90,
    left: 10,
  },
  outputs: {
    averageEmployees: 95,
    attritionRatePercent: 10.526315789473683,
    formattedRate: '10.53',
  },
  prose:
    'With 100 employees at start, 90 at end, and 10 who left, average headcount is 95 and the attrition rate is 10.53%.',
} as const;
