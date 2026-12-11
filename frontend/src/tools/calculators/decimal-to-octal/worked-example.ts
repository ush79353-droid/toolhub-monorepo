/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert decimal 125 to octal',
  inputs: {
    value: '125',
    direction: 'decimal-to-octal' as const,
  },
  outputs: {
    output: '175',
    formula: '125₁₀ = 175₈',
  },
  prose:
    'Decimal 125 converts to octal 175 (125₁₀ = 175₈).',
} as const;
