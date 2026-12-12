/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Hello world welcome to Pig Latin',
  inputs: {
    text: 'Hello world, welcome to Pig Latin!',
    vowelSuffix: 'way' as const,
    preserveCapitalization: true,
    preservePunctuation: true,
    splitHyphens: true,
  },
  outputs: {
    translatedText: 'Ellohay orldway, elcomeway otay Igpay Atinlay!',
    wordCount: 6,
  },
  prose:
    '“Hello world, welcome to Pig Latin!” translates to “Ellohay orldway, elcomeway otay Igpay Atinlay!” with the way vowel suffix.',
} as const;
