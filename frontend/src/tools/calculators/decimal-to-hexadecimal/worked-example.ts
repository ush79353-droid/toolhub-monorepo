/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert decimal 255 to hexadecimal',
  inputs: {
    value: '255',
    direction: 'decimal-to-hex' as const,
    representation: 'unsigned' as const,
    fixedWidth: false,
  },
  outputs: {
    output: 'FF',
    formula: '255₁₀ = FF₁₆',
  },
  prose:
    'Decimal 255 converts to hexadecimal FF (255₁₀ = FF₁₆).',
} as const;
