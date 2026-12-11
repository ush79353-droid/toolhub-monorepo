/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Centimeters to millimeters',
  inputs: {
    source: 'centimeters' as const,
    centimeters: 25,
    millimeters: null,
  },
  outputs: {
    source: 'centimeters',
    centimeters: 25,
    millimeters: 250,
    explanation: '25 cm × 10 = 250 mm',
  },
  prose:
    '25 cm equals 250 mm.',
} as const;
