/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'All-correct cat age quiz score',
  inputs: {
    answers: {
      q1: 'C' as const,
      q2: 'B' as const,
      q3: 'C' as const,
      q4: 'B' as const,
      q5: 'A' as const,
    },
    showExplanations: true,
  },
  outputs: {
    complete: true,
    score: 5,
    maxScore: 5,
    formattedScore: '5/5',
  },
  prose:
    'Answering all five cat-age quiz questions correctly scores 5/5.',
} as const;
