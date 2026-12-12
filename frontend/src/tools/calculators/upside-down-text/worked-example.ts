/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'hello in normal upside-down mode',
  inputs: {
    text: 'hello',
    mode: 'normal' as const,
  },
  outputs: {
    transformedText: 'ɥǝllo',
    wordCount: 1,
    unsupportedCharacterCount: 0,
  },
  prose:
    'In normal upside-down mode, "hello" becomes "ɥǝllo" with 1 word and no unsupported characters.',
} as const;