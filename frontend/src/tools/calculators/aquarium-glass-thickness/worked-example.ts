/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '48×18×24 in annealed aquarium glass',
  inputs: {
    lengthIn: 48,
    widthIn: 18,
    heightIn: 24,
    safetyFactor: 3.8,
    glassType: 'annealed' as const,
    strengthPa: 19200000,
    waterDensity: 1000,
    glassDensity: 2500,
    bottomSupport: 'full' as const,
    extraWeightKg: 0,
  },
  outputs: {
    volumeM3: 0.3398021591039999,
    volumeL: 339.8021591039999,
    wallThicknessStockM: 0.012,
    wallThicknessCalcM: 0.011582173412587823,
    glassWeightKg: 78.03855359999999,
    waterWeightKg: 339.8021591039999,
    totalWeightKg: 417.8407127039999,
  },
  prose:
    'A 48×18×24 in annealed aquarium filled to the brim needs about 12 mm stock wall glass (calc 11.58 mm), holds 339.8 L, and totals about 417.8 kg with glass and water.',
} as const;
