/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'A1Z26 encoding of HELLO',
  inputs: {
    text: 'HELLO',
    method: 'a1z26' as const,
    direction: 'letters-to-numbers' as const,
    separator: 'hyphen' as const,
    preserveSpaces: true,
  },
  outputs: {
    output: '8-5-12-12-15',
  },
  prose:
    'Encoding HELLO with A1Z26 (hyphen separator) yields 8-5-12-12-15.',
} as const;
