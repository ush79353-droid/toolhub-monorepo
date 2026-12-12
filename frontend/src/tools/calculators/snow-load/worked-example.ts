/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10 cm very wet snow on a flat 10×10 m roof',
  inputs: {
    lengthM: 10,
    widthM: 10,
    pitchX12: 0,
    coverCm: 10,
    snowType: 'veryWet' as const,
    ssKpa: 2.6,
    srKpa: 0.3,
  },
  outputs: {
    pitchDeg: 0,
    roofAreaM2: 100,
    densityKgM3: 750,
    snowLoadKpa: 0.735499,
    totalSnowWeightKg: 7500,
    maxLoadKpa: 1.73,
    maxCoverCm: 23.5215,
    maxWeightKg: 17641.09,
    shouldShovel: false,
    interpretation: 'Snow load 0.735 kPa under max 1.73 kPa for this location.',
  },
  prose:
    'Ten centimetres of very wet snow on a flat 10×10 m roof produces about 0.735499 kPa (7,500 kg total), under the Part 9 max of 1.73 kPa for Ss 2.6 and Sr 0.3.',
} as const;
