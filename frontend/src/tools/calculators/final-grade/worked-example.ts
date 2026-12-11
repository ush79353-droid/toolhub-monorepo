/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Final course grade from current grade and exam',
  inputs: {
    currentGrade: 85,
    examWeightPercent: 30,
    examScore: 90,
  },
  outputs: {
    finalGrade: 86.5,
    display: '86.50',
    letter: 'B',
  },
  prose:
    'With a current grade of 85%, a final exam weight of 30%, and an exam score of 90%, the final course grade is 86.50% (B).',
} as const;
