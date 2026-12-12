/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1 square meter to square feet',
  inputs: {
    source: 'squareMeters' as const,
    value: 1,
    otherUnit: 'cm2' as const,
  },
  outputs: {
    squareMeters: 1,
    squareFeet: 10.763910416709722,
    otherValue: 10000,
    otherUnit: 'cm2',
    explanation: '1 m² = 10.7639104167 ft² = 10000 cm²',
  },
  prose:
    '1 square meter equals 10.7639104167 square feet (also 10,000 cm²).',
} as const;
