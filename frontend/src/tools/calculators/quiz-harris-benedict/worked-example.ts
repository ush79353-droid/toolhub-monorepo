/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'All-correct Harris–Benedict quiz score',
  inputs: {
    answers: {
      q1: 'A' as const,
      q2: 'A' as const,
      q3: 'B' as const,
      q4: 'B' as const,
      q5: 'B' as const,
      q6: 'D' as const,
      q7: 'C' as const,
    },
  },
  outputs: {
    complete: true,
    score: 7,
    maxScore: 7,
    formattedScore: '7/7',
  },
  prose:
    'Answering all seven Harris–Benedict quiz questions correctly scores 7/7.',
} as const;
