/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '4×8 ft × 1/4 in average aluminum plate',
  inputs: {
    alloy: 'average' as const,
    shape: 'rectangular' as const,
    lengthM: 1.2192,
    widthM: 2.4384,
    thicknessM: 0.00635,
    diameterM: 0,
    outerDiameterM: 0,
    wallThicknessM: 0,
    pieces: 1,
    massUnit: 'kg' as const,
  },
  outputs: {
    volumeM3: 0.018877898,
    densityKgPerM3: 2700,
    totalWeightKg: 50.9703238656,
    formattedWeight: '50.97 kg',
  },
  prose:
    'A 4×8 ft plate 1/4 in thick in average aluminum (2,700 kg/m³) weighs about 50.97 kg.',
} as const;
