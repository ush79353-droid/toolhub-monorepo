/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Five mild steel 20 cm squares × 1 cm',
  inputs: {
    steelType: 'mild' as const,
    shape: 'square' as const,
    sideCm: 20,
    thicknessCm: 1,
    quantity: 5,
  },
  outputs: {
    densityKgM3: 7870,
    areaCm2: 400,
    volumeCm3: 400,
    volumeM3: 0.0004,
    weightPerPieceKg: 3.148,
    totalWeightKg: 15.74,
    interpretation: '5 × 3.15 kg = 15.74 kg total.',
  },
  prose:
    'Five 20 cm mild steel squares 1 cm thick weigh 3.148 kg each, for 15.74 kg total.',
} as const;
