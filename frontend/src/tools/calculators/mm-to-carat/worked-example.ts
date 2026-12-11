/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Round diamond 6 mm × 2 mm depth',
  inputs: {
    shape: 'round' as const,
    diameterMm: 6,
    lengthMm: null,
    widthMm: null,
    depthMm: 2,
    girdle: 'medium' as const,
    shapeCorrection: 1,
  },
  outputs: {
    carats: 0.4392,
    grams: 0.08784,
    milligrams: 87.84,
    caratLabel: '0.439 ct',
    gramLabel: '0.0878 g',
  },
  prose:
    'A round diamond 6 mm in diameter and 2 mm deep estimates to 0.4392 ct (0.08784 g / 87.84 mg), shown as 0.439 ct.',
} as const;
