/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Round diamond 6.5 mm diameter × 3.9 mm depth',
  inputs: {
    diameterMm: 6.5,
    depthMm: 3.9,
  },
  outputs: {
    carats: 1.0051275000000002,
    grams: 0.20102550000000005,
    milligrams: 201.02550000000002,
  },
  prose:
    'A round diamond 6.5 mm in diameter and 3.9 mm deep weighs about 1.0051275000000002 carats (0.20102550000000005 g).',
} as const;
