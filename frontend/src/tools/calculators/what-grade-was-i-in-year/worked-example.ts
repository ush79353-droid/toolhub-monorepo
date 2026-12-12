/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Kindergarten start year equals year of interest',
  inputs: {
    startingGradeId: 'kindergarten' as const,
    schoolYearBeginning: 2016,
    yearOfInterest: 2016,
  },
  outputs: {
    yearsElapsed: 0,
    gradeLabel: 'Kindergarten',
    primaryLabel: 'Kindergarten',
    status: 'in_grade' as const,
  },
  prose:
    'Starting Kindergarten in 2016, you were in Kindergarten in 2016 (0 years elapsed).',
} as const;