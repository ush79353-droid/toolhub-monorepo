/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Reverse text of Hello',
  inputs: {
    text: 'Hello',
    mode: 'reverse-text' as const,
  },
  outputs: {
    mode: 'reverse-text' as const,
    output: 'olleH',
    inputGraphemes: 5,
    outputGraphemes: 5,
    wordCount: 1,
    unsupportedMapped: 0,
  },
  prose:
    'Reversing the text “Hello” yields “olleH” (5 graphemes, 1 word).',
} as const;
