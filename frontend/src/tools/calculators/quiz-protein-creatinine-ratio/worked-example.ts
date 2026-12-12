/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'All-correct protein/creatinine ratio quiz score',
  inputs: {
    answers: {
      q1: 'B' as const,
      q2: 'B' as const,
      q3: 'A' as const,
      q4: 'C' as const,
      q5: 'B' as const,
    },
  },
  outputs: {
    complete: true,
    score: 5,
    maxScore: 5,
    formattedScore: '5/5',
  },
  prose:
    'Answering all five protein/creatinine ratio quiz questions correctly scores 5/5.',
} as const;
