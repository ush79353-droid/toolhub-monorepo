/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Alder red log green weight',
  inputs: {
    densityKgM3: 736.8,
    shape: 'log' as const,
    diameterSmallCm: 30,
    diameterLargeCm: 30,
    diameterMidCm: null,
    lengthM: 3,
    boardThicknessCm: null,
    boardWidthCm: null,
    quantityMode: 'count' as const,
    quantity: 1,
    stackWidthM: null,
    stackHeightM: null,
  },
  outputs: {
    densityKgM3: 736.8,
    volumePerPieceM3: 0.212058,
    weightPerPieceKg: 156.244,
    pieceCount: 1,
    totalVolumeM3: 0.212058,
    totalWeightKg: 156.244,
    interpretation: '156.24 kg/piece · 1 pcs → 156.24 kg total.',
  },
  prose:
    'An alder red log (736.8 kg/m³) with 30 cm ends and length 3 m has volume 0.212058 m³ and weighs 156.244 kg per piece.',
} as const;
