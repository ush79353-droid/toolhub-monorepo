/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Turnover from start, end, and departures',
  inputs: {
    employeesAtStart: 100,
    employeesAtEnd: 90,
    employeesWhoLeft: 10,
  },
  outputs: {
    averageEmployees: 95,
    turnoverRatePercent: 10.526315789473683,
    formattedRate: '10.53',
    formattedAverage: '95',
  },
  prose:
    'With 100 employees at start, 90 at end, and 10 who left, average headcount is 95 and the turnover rate is 10.53%.',
} as const;