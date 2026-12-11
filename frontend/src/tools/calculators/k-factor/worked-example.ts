/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'K-factor bend allowance from thickness, radius, angle, and K',
  inputs: {
    thicknessMm: 2,
    insideRadiusMm: 2,
    bendAngleDeg: 90,
    bendAllowanceMm: null,
    kFactor: 0.5,
    neutralAxisMm: null,
  },
  outputs: {
    thicknessMm: 2,
    insideRadiusMm: 2,
    bendAngleDeg: 90,
    bendAllowanceMm: 4.712389,
    kFactor: 0.5,
    neutralAxisMm: 1,
    interpretation: 'K = 0.5; BA = 4.712 mm; neutral axis t = 1 mm.',
  },
  prose:
    'With thickness 2 mm, inside radius 2 mm, bend angle 90°, and K-factor 0.5, bend allowance is 4.712389 mm and the neutral-axis distance is 1 mm.',
} as const;
