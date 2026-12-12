/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'UTF-8 Hello to hexadecimal',
  inputs: {
    text: 'Hello',
    encoding: 'utf-8' as const,
    separatorPreset: 'space' as const,
    customSeparator: '',
  },
  outputs: {
    hex: '48 65 6C 6C 6F',
    bytes: [72, 101, 108, 108, 111],
    byteCount: 5,
    characterCount: 5,
    codePointCount: 5,
    encoding: 'utf-8' as const,
    separatorLabel: 'space',
    empty: false,
    summaryText: 'UTF-8 · 5 bytes · 48 65 6C 6C 6F',
  },
  prose:
    'The UTF-8 text “Hello” converts to the space-separated hex 48 65 6C 6C 6F (5 bytes).',
} as const;
