/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Four-step stair with 25 cm tread',
  inputs: {
    steps: 4,
    treadCm: 25,
    riseCm: 20,
    angledRisers: false,
    throatCm: 10,
    widthCm: 100,
    wastePct: 5,
  },
  outputs: {
    volumeM3: 0.228062,
    purchaseVolumeM3: 0.239466,
    stairAngleDeg: 38.6598,
    staircaseLengthCm: 128.0625,
    interpretation: '0.2281 m³ needed · purchase 0.2395 m³ @5% waste.',
  },
  prose:
    'A 4-step stair with 25 cm tread, 20 cm rise, 10 cm throat, and 100 cm width needs 0.228062 m³ of concrete (0.239466 m³ to purchase at 5% waste).',
} as const;
