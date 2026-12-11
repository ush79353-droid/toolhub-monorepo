/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Steel plate 1×0.5×0.01 m',
  inputs: {
    densityKgM3: 7860,
    shape: 'rectangular' as const,
    lengthM: 1,
    widthM: 0.5,
    thicknessM: 0.01,
    diameterM: null,
    outerDiameterM: null,
    wallThicknessM: null,
    quantity: 1,
  },
  outputs: {
    densityKgM3: 7860,
    volumePerPieceM3: 0.005,
    quantity: 1,
    totalWeightKg: 39.3,
    interpretation: '39.3 kg for 1 piece(s) @ 7860 kg/m³.',
  },
  prose:
    'A steel plate 1×0.5×0.01 m (density 7860 kg/m³) has volume 0.005 m³ and weighs 39.3 kg.',
} as const;
