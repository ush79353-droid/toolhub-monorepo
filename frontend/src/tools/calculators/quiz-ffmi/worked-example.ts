/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'All-correct FFMI quiz score',
  inputs: {
    answers: {
      q1: 'B' as const,
      q2: 'B' as const,
      q3: 'B' as const,
      q4: 'B' as const,
      q5: 'B' as const,
      q6: 'C' as const,
      q7: 'C' as const,
      q8: 'C' as const,
    },
  },
  outputs: {
    complete: true,
    score: 8,
    maxScore: 8,
    formattedScore: '8/8',
    unlockedThrough: 8,
  },
  prose:
    'Answering all eight FFMI quiz questions correctly scores 8/8 with every question unlocked.',
} as const;
