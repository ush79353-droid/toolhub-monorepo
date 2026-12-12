/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'All seven pipe-weight quiz answers correct',
  inputs: {
    answers: [
      'Pipe material density and volume',
      'The heavier pipe has thicker walls',
      'The weight of one unit of pipe length',
      'It increases proportionally',
      'π × [(Do/2)² − (Di/2)²] × L',
      'PVC',
      'Because pipes often come in many different lengths',
    ] as const,
  },
  outputs: {
    score: 7,
    total: 7,
    allAnswered: true,
    interpretation: 'Score 7 / 7.',
  },
  prose:
    'Answering all seven pipe-weight quiz questions correctly scores 7 / 7.',
} as const;
