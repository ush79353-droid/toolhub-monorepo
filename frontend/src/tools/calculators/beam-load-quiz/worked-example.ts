/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Perfect score on the beam-load quiz',
  inputs: {
    answers: [
      'The span',
      'Pinned and Roller',
      'True',
      'The weight is split equally between both supports',
      'True',
    ],
  },
  outputs: {
    score: 5,
    total: 5,
    allAnswered: true,
    interpretation: 'Score 5 / 5.',
  },
  prose:
    'Answering all five beam-load quiz questions correctly yields a score of 5 / 5.',
} as const;
