/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Custom title case for the quick brown fox',
  inputs: {
    text: 'the quick brown fox jumps over the lazy dog',
    caseType: 'title' as const,
    titleStyle: 'custom' as const,
  },
  outputs: {
    output: 'The Quick Brown Fox Jumps Over the Lazy Dog',
    caseTypeLabel: 'Title case',
    titleStyleLabel: 'Custom Title Case',
    charCount: 43,
    wordCount: 9,
  },
  prose:
    'Custom title case turns “the quick brown fox jumps over the lazy dog” into “The Quick Brown Fox Jumps Over the Lazy Dog” (9 words).',
} as const;
