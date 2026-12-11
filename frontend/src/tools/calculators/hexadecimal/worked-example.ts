/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Decimal 255 to hexadecimal',
  inputs: {
    decimal: '255',
  },
  outputs: {
    decimal: '255',
    hexadecimal: 'FF',
  },
  prose:
    'The decimal number 255 converts to hexadecimal FF.',
} as const;
