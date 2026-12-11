/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'All five quiz answers correct',
  inputs: {
    answers: {
      q1: 'C' as const,
      q2: 'B' as const,
      q3: 'C' as const,
      q4: 'B' as const,
      q5: 'A' as const,
    },
    showExplanations: false,
  },
  outputs: {
    complete: true,
    score: 5,
    maxScore: 5,
    formattedScore: '5/5',
  },
  prose:
    'Answering C, B, C, B, and A on the five dog size quiz questions scores 5/5.',
} as const;
