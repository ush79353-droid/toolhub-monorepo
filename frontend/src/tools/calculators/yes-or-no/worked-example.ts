/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Yes or No answer with session statistics',
  inputs: {
    bit: 0,
    question: 'Should I take the trip?',
  },
  outputs: {
    answer: 'YES',
    stats: {
      total: 1,
      yesCount: 1,
      noCount: 0,
      yesPercentage: 100,
      noPercentage: 0,
    },
  },
  prose:
    'For the question “Should I take the trip?”, the generator returns YES; after one decision the session shows 1 total (100% YES).',
} as const;