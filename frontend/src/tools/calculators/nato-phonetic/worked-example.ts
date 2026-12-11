/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'HELLO in NATO phonetic alphabet',
  inputs: {
    text: 'HELLO',
    digitStyle: 'aviation' as const,
    wordSeparator: 'slash' as const,
    punctuationMode: 'preserve' as const,
    outputCase: 'title' as const,
  },
  outputs: {
    output: 'Hotel Echo Lima Lima Oscar',
    success: true,
    recognizedTokens: 5,
  },
  prose:
    'The word HELLO spells as Hotel Echo Lima Lima Oscar in the NATO phonetic alphabet.',
} as const;
