/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Binary UTF-8 decode to Hi',
  inputs: {
    binary: '01001000 01101001',
    encoding: 'utf-8' as const,
  },
  outputs: {
    text: 'Hi',
    decimals: [72, 105] as const,
  },
  prose:
    'Binary 01001000 01101001 (UTF-8) decodes to the text “Hi” (bytes 72 and 105).',
} as const;
