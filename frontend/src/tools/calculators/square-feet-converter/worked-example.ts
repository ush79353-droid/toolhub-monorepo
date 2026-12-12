/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 100 ft² to m²',
  inputs: {
    source: 'squareFeet' as const,
    value: 100,
    targetUnit: 'm2' as const,
  },
  outputs: {
    squareFeet: 100,
    converted: 9.290304,
    targetUnit: 'm2' as const,
    explanation: '100 ft² = 9.290304 m²',
  },
  prose:
    '100 square feet equals 9.290304 square meters.',
} as const;
