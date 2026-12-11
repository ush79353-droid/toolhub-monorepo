/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Kindergarten start year to graduation year',
  inputs: {
    schoolYearBegins: 2026,
    startingGradeIndex: 0,
  },
  outputs: {
    graduationYear: 2039,
  },
  prose:
    'Starting kindergarten in the 2026 school year leads to a high school graduation year of 2039.',
} as const;
