/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Single-panel directional backing with overhang',
  inputs: {
    fabricType: 'backing' as const,
    quiltWidthCm: 150,
    quiltLengthCm: 200,
    boltWidthCm: 275,
    fabricOrientation: 'directional' as const,
    overhangCm: 10,
    seamAllowanceCm: 1,
    purchaseIncrement: 'exact' as const,
  },
  outputs: {
    requiredWidthCm: 170,
    requiredLengthCm: 220,
    panelCount: 1,
    selectedLayout: 'standard',
    totalFabricLengthCm: 220,
    fabricYardageYd: 2.405949256342957,
    fabricMeters: 2.2,
    purchaseLengthCm: 220,
  },
  prose:
    'A 150×200 cm quilt with 10 cm overhang needs one standard backing panel: buy 220 cm (2.2 m / about 2.41 yd) on a 275 cm bolt.',
} as const;
