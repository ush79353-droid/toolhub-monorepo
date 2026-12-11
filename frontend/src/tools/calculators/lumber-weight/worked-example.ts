/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Alder red plank weight',
  inputs: {
    densityKgM3: 448.5,
    lengthM: 2,
    widthM: 0.2,
    thicknessM: 0.05,
    quantity: 1,
  },
  outputs: {
    densityKgM3: 448.5,
    volumePerPieceM3: 0.02,
    weightPerPieceKg: 8.97,
    quantity: 1,
    totalVolumeM3: 0.02,
    totalWeightKg: 8.97,
    interpretation: '8.97 kg · 0.02 m³ (1 pcs @ 448.5 kg/m³).',
  },
  prose:
    'One alder red plank at 448.5 kg/m³ measuring 2 m × 0.2 m × 0.05 m weighs 8.97 kg.',
} as const;
