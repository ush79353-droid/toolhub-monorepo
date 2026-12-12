/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Practice SAT raw accuracy from module counts',
  inputs: {
    rwM1: 24,
    rwM2: 22,
    mathM1: 20,
    mathM2: 18,
    rwRoute: 'unknown',
    mathRoute: 'unknown',
  },
  outputs: {
    readingWritingCorrect: 46,
    mathCorrect: 38,
    totalCorrect: 84,
    readingWritingAccuracy: 85.19,
    mathAccuracy: 86.36,
    overallAccuracy: 85.71,
    estimateAvailable: false,
  },
  prose:
    'Getting 24 and 22 correct on Reading & Writing modules and 20 and 18 on Math modules yields 84 total correct (85.71% overall accuracy); scaled score estimates are not invented.',
} as const;
