/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 6 feet to centimeters',
  inputs: {
    source: 'feet' as const,
    value: 6,
  },
  outputs: {
    feet: 6,
    centimeters: 182.88,
    explanation: '6 ft × 30.48 = 182.88 cm',
  },
  prose:
    '6 feet equals 182.88 centimeters (6 ft × 30.48 = 182.88 cm).',
} as const;
