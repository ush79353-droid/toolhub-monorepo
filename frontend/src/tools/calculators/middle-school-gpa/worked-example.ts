/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Unweighted GPA from five letter grades',
  inputs: {
    gradePoints: [4.0, 3.3, 3.0, 3.7, 3.0],
  },
  outputs: {
    unweightedGpa: 3.4,
    display: '3.40',
  },
  prose:
    'Letter grades A, B+, B, A-, and B (4.0, 3.3, 3.0, 3.7, 3.0) average to an unweighted GPA of 3.40.',
} as const;
