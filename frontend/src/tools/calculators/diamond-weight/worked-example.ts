/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Round diamond 6.5 × 3.9 mm',
  inputs: {
    shape: 'round' as const,
    diameterMm: 6.5,
    lengthMm: null,
    widthMm: null,
    depthMm: 3.9,
    girdle: 'medium' as const,
    weightCorrection: 1,
    adjustmentFactor: 1,
  },
  outputs: {
    carats: 1.0051275000000002,
    grams: 0.20102550000000005,
    milligrams: 201.02550000000002,
    caratLabel: '1.005 ct',
    gramLabel: '0.201 g',
  },
  prose:
    'A round diamond 6.5 mm in diameter and 3.9 mm deep weighs about 1.005 ct (0.201 g).',
} as const;
