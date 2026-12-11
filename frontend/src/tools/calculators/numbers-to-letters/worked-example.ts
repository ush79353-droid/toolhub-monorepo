/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'A1Z26 numbers to letters',
  inputs: {
    numbers: '1 2 3',
    separator: 'none' as const,
    letterCase: 'upper' as const,
  },
  outputs: {
    text: 'ABC',
  },
  prose:
    'With A1Z26 encoding, the numbers 1 2 3 convert to the letters ABC.',
} as const;
