/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Semester GPA from quality points and credits',
  inputs: {
    qualityPoints: 45,
    credits: 12,
  },
  outputs: {
    gpa: 3.75,
    display: '3.75',
  },
  prose:
    'With 45 quality points across 12 credit hours, the semester GPA is 3.75.',
} as const;
