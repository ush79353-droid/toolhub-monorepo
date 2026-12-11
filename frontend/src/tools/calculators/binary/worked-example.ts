/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Decimal 5 to 8-bit binary',
  inputs: {
    decimal: '5',
    bits: 8,
  },
  outputs: {
    binary: '00000101',
    decimalDisplay: '5',
  },
  prose:
    'The signed 8-bit binary representation of decimal 5 is 00000101.',
} as const;
