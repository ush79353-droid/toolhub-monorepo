/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Uppercase phrase to lowercase',
  inputs: {
    text: 'HELLO WORLD',
  },
  outputs: {
    lowercase: 'hello world',
    characters: 11,
    words: 2,
    lines: 1,
  },
  prose:
    'Converting "HELLO WORLD" to lowercase yields "hello world" (11 characters, 2 words, 1 line).',
} as const;