/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Workforce absenteeism rate',
  inputs: {
    totalEmployees: 10,
    totalWorkdays: 20,
    totalDaysAbsent: 8,
  },
  outputs: {
    availableEmployeeWorkdays: 200,
    absenteeismRate: 4,
    rateDisplay: '4%',
    summaryLine: 'Absenteeism rate: 4%',
  },
  prose:
    'With 10 employees, 20 workdays each, and 8 days absent, the absenteeism rate is 4%.',
} as const;
