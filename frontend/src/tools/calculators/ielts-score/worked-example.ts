/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Academic IELTS overall 7.0',
  inputs: {
    testType: 'academic' as const,
    listeningCorrect: 32,
    readingCorrect: 30,
    writingBand: 6.5,
    speakingBand: 7.0,
  },
  outputs: {
    listeningBand: 7.5,
    readingBand: 7,
    writingBand: 6.5,
    speakingBand: 7,
    averageExact: 7,
    overallBand: 7,
    descriptorLabel: 'Good User',
    summaryText: 'Overall IELTS 7.0 (L7.5 R7.0 W6.5 S7.0)',
  },
  prose:
    'With Academic listening 32/40 (7.5), reading 30/40 (7.0), writing 6.5, and speaking 7.0, the overall IELTS band is 7.0 (Good User).',
} as const;
