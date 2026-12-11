/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Feet to yards at eight yards',
  inputs: {
    source: 'feet' as const,
    feet: 24,
    yards: null,
  },
  outputs: {
    source: 'feet' as const,
    feet: 24,
    yards: 8,
    explanation: '24 ft ÷ 3 = 8 yd',
  },
  prose:
    'Converting 24 feet gives 8 yards (24 ft ÷ 3 = 8 yd).',
} as const;
