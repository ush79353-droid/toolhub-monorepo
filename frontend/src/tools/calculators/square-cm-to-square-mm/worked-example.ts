/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 5 cm² to mm²',
  inputs: {
    source: 'squareCentimeters' as const,
    value: 5,
  },
  outputs: {
    squareCentimeters: 5,
    squareMillimeters: 500,
    explanation: '5 cm² = 500 mm²',
  },
  prose:
    '5 square centimeters equals 500 square millimeters.',
} as const;
