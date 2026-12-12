/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Round infant sandbox sand fill',
  inputs: {
    shape: 'round' as const,
    ageBand: 'infant' as const,
    depthInches: 2.5,
    depthUnit: 'cm' as const,
    radiusIn: 39.37007874015748,
    lengthIn: 0,
    widthIn: 0,
    sideIn: 0,
    areaIn2: 0,
    densityLbPerIn3: 0.087874,
    bagWeightLb: 50,
    volumeUnit: 'ft3' as const,
    weightUnit: 'lb' as const,
  },
  outputs: {
    depthInches: 2.5,
    depthDisplay: '6.35',
    baseAreaIn2: 4869.478352020884,
    volumeIn3: 12173.69588005221,
    volumeDisplay: '7.04',
    sandMassLb: 1069.7513517637078,
    sandMassDisplay: '1069.8',
    bagsNeeded: 22,
  },
  prose:
    'A round infant sandbox with radius 100 cm and 6.35 cm depth needs about 7.04 ft³ of sand (1069.8 lb), or 22 bags of 50 lb.',
} as const;
