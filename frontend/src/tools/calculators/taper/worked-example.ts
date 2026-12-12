/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Taper ratio and half-angle from diameters and length',
  inputs: {
    majorDiameterMm: 20,
    minorDiameterMm: 10,
    taperLengthMm: 50,
    taperRatio: null,
    halfAngleDeg: null,
  },
  outputs: {
    majorDiameterMm: 20,
    minorDiameterMm: 10,
    taperLengthMm: 50,
    taperRatio: 0.2,
    halfAngleDeg: 5.710593,
    interpretation: 'T ≈ 0.2; half-angle θ ≈ 5.7106°.',
  },
  prose:
    'With major diameter 20 mm, minor diameter 10 mm, and taper length 50 mm, the taper ratio is 0.2 and the half-angle is 5.710593°.',
} as const;
