/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Binary 1010 to hexadecimal',
  inputs: {
    binary: '1010',
  },
  outputs: {
    hexadecimal: 'A',
    decimal: '10',
    octal: '12',
  },
  prose:
    'Binary 1010 converts to hexadecimal A (decimal 10, octal 12).',
} as const;
