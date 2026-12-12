/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '0.2 m diameter well, 30 m deep, 10 m static water',
  inputs: {
    diameter: 0.2,
    diameterUnit: 'm' as const,
    totalDepth: 30,
    totalDepthUnit: 'm' as const,
    staticWaterDepth: 10,
    staticWaterDepthUnit: 'm' as const,
    resultUnit: 'm3' as const,
  },
  outputs: {
    waterColumnHeightMeters: 20,
    wellWaterVolumeM3: 0.628319,
    threeWellVolumesM3: 1.884956,
    wellWaterVolumeDisplay: 0.6283,
    liters: 628.3185,
  },
  prose:
    'A 0.2 m diameter well 30 m deep with static water at 10 m has a 20 m water column and about 0.6283 m³ (628.3 L) of water in the bore.',
} as const;