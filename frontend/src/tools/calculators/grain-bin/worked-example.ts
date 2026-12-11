/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Round flat-roof grain bin capacity',
  inputs: {
    shape: 'round' as const,
    roof: 'none' as const,
    hasHopper: false,
    diameterM: 10,
    sidewallHeightM: 8,
    roofHeightM: 0,
    hopperHeightM: 0,
    lengthM: 0,
    widthM: 0,
    grainDensityKgM3: 750,
  },
  outputs: {
    volumeM3: 628.3185,
    volumeBushels: 489.2088,
    totalWeightKg: 471238.9,
  },
  prose:
    'A round bin 10 m in diameter with 8 m sidewalls holds about 628.3185 m³ (489.2088 bushels), or 471238.9 kg at 750 kg/m³.',
} as const;
