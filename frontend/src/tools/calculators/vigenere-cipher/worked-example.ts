/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Encode HELLO with key KEY',
  inputs: {
    text: 'HELLO',
    key: 'KEY',
    mode: 'encode' as const,
  },
  outputs: {
    output: 'RIJVS',
    mode: 'encode' as const,
    keyNormalized: 'KEY',
    lettersTransformed: 5,
  },
  prose:
    'Encoding HELLO with key KEY yields ciphertext RIJVS (5 letters transformed).',
} as const;