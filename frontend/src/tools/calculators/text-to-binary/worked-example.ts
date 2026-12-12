/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'UTF-8 Hello to binary',
  inputs: {
    text: 'Hello',
    encoding: 'utf-8' as const,
    separatorPreset: 'space' as const,
    customSeparator: '',
  },
  outputs: {
    binary: '01001000 01100101 01101100 01101100 01101111',
    bytes: [72, 101, 108, 108, 111],
    byteCount: 5,
    bitCount: 40,
    characterCount: 5,
    codePointCount: 5,
    encoding: 'utf-8' as const,
    separatorLabel: 'space',
    empty: false,
    summaryText:
      'UTF-8 · 5 bytes · 40 bits · 01001000 01100101 01101100 01101100 01101111',
  },
  prose:
    'The UTF-8 text “Hello” converts to the space-separated binary 01001000 01100101 01101100 01101100 01101111 (5 bytes, 40 bits).',
} as const;
