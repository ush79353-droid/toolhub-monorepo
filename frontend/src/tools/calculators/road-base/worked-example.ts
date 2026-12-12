/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1 m² road base at 0.76 m depth',
  inputs: {
    lengthM: 1,
    widthM: 1,
    depthM: 0.76,
    densityKgM3: 1430,
    compressionPct: 0,
    priceBasis: 'ton' as const,
  },
  outputs: {
    areaM2: 1,
    volumeM3: 0.76,
    densityKgM3: 1430,
    estimatedTonnes: 1.0868,
    compressionPct: 0,
    compressedTonnes: 1.0868,
    priceBasis: 'ton' as const,
    totalCostPkr: null,
  },
  prose:
    'A 1 m × 1 m area at 0.76 m depth and 1,430 kg/m³ yields 0.76 m³ and about 1.0868 t of road base with no compression allowance.',
} as const;
