/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Hex 48 69 to UTF-8 text',
  inputs: {
    hex: '48 69',
    encoding: 'utf-8' as const,
  },
  outputs: {
    text: 'Hi',
    pairs: ['48', '69'] as const,
    decimals: [72, 105] as const,
  },
  prose:
    'Hex bytes 48 69 decoded as UTF-8 produce the text Hi (decimal 72 105).',
} as const;
