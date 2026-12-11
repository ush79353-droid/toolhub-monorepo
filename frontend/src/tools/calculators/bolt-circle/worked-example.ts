/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Five holes on R=50 mm',
  inputs: {
    holeCount: 5,
    firstAngleDeg: 0,
    offsetXMm: 0,
    offsetYMm: 0,
    radiusMm: 50,
  },
  outputs: {
    hole1: { angleDeg: 0, xMm: 50, yMm: 0 },
    hole2: { angleDeg: 72, xMm: 15.45085, yMm: 47.552826 },
  },
  prose:
    'Five holes on a 50 mm radius with first angle 0° place hole 1 at (50, 0) mm and hole 2 at ≈(15.45085, 47.552826) mm.',
} as const;
