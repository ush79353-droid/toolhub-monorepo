/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Weighted Q1/Q2/final semester grade',
  inputs: {
    q1: 85,
    w1: 40,
    q2: 90,
    w2: 40,
    finalExam: 80,
    w3: 20,
  },
  outputs: {
    semesterGrade: 86,
  },
  prose:
    'With Q1 85% (40%), Q2 90% (40%), and final 80% (20%), the weighted semester grade is 86%.',
} as const;
