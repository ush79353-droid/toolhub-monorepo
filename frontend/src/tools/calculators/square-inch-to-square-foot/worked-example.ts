/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '576 square inches to square feet',
  inputs: {
    source: 'squareInches' as const,
    value: 576,
  },
  outputs: {
    source: 'squareInches',
    squareInches: 576,
    squareFeet: 4,
    explanation: '576 in² = 4 ft²',
  },
  prose:
    '576 square inches equal 4 square feet (576 in² = 4 ft²).',
} as const;
