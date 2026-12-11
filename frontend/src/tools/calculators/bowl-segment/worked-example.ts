/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Nine-segment bowl ring',
  inputs: {
    segments: 9,
    outerRadiusCm: 12,
    outerFudgeCm: 0,
    ringThicknessCm: 1,
    innerFudgeCm: 0,
  },
  outputs: {
    segments: 9,
    alphaDeg: 20,
    interiorAngleDeg: 40,
    segmentThicknessCm: 1.663381,
    innerLengthCm: 7.524443,
    outerLengthCm: 8.735286,
    outerRadiusCm: 12,
    innerRadiusCm: 11,
    outerDiameterCm: 24,
    innerDiameterCm: 22,
    outerCircumferenceCm: 75.398224,
    innerCircumferenceCm: 69.115038,
  },
  prose:
    'A 9-segment bowl ring with 12 cm outer radius and 1 cm ring thickness has α = 20°, segment thickness 1.663381 cm, inner length 7.524443 cm, and outer length 8.735286 cm.',
} as const;
