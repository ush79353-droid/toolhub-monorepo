/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '60 ft diameter round pen with 12 ft panels',
  inputs: {
    diameterM: 18.288,
    panelLengthM: 3.6576,
  },
  outputs: {
    diameterM: 18.288,
    circumferenceM: 57.453446,
    panelLengthM: 3.6576,
    panelCount: 16,
    interpretation: '16 panels of 3.658 m for Ø 18.288 m.',
  },
  prose:
    'A round pen 18.288 m (60 ft) in diameter with 3.6576 m (12 ft) panels needs 16 panels around a 57.453446 m circumference.',
} as const;
