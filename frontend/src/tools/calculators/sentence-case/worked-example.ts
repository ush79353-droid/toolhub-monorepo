/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Basic sentence case conversion',
  inputs: {
    text: 'HELLO WORLD',
    capitalizeEverySentenceMode: false,
  },
  outputs: {
    output: 'Hello world',
    modeLabel: 'Sentence case (first letter)',
  },
  prose:
    'Converting "HELLO WORLD" with first-letter sentence case yields "Hello world".',
} as const;
