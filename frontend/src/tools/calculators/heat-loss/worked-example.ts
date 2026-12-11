/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '5×5×2.7 m mediocre intermediate room',
  inputs: {
    lengthM: 5,
    widthM: 5,
    heightM: 2.7,
    roomLevel: 'intermediate' as const,
    insulation: 'mediocre' as const,
    customUValue: null,
    externalWalls: 4,
    windows: 0,
    doors: 0,
    internalTempC: 20,
    ambientTempC: -20,
  },
  outputs: {
    externalWallAreaM2: 54,
    heatLossCoefficientWK: 54,
    deltaTC: 40,
    powerW: 2160,
    interpretation: 'Heat loss 54 W/K · power 2160 W at ΔT=40°C.',
  },
  prose:
    'A 5×5×2.7 m intermediate room with mediocre insulation and four external walls loses heat at 54 W/K, needing 2160 W at a 40°C temperature difference.',
} as const;
