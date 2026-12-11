/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Binary 1010 to octal',
  inputs: {
    binary: '1010',
    direction: 'binary-to-octal' as const,
  },
  outputs: {
    output: '12',
    paddedInput: '001010',
  },
  prose:
    'Binary 1010 converts to octal 12 (grouped as 001 010).',
} as const;
