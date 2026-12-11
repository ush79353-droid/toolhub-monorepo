/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '100 cubic feet to cubic meters',
  inputs: {
    source: 'cubicFeet' as const,
    value: 100,
  },
  outputs: {
    cubicFeet: 100,
    cubicMeters: 2.8316846592,
    explanation: '100 ft³ × 0.028316846592 = 2.8316846592 m³',
  },
  prose:
    '100 cubic feet equals 2.8316846592 cubic meters (100 ft³ × 0.028316846592).',
} as const;
