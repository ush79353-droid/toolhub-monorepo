/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Ten boards 2×0.3×0.05 m',
  inputs: {
    lengthM: 2,
    widthM: 0.3,
    thicknessM: 0.05,
    quantity: 10,
    pricePerPiece: null,
  },
  outputs: {
    volumePerPieceM3: 0.03,
    totalVolumeM3: 0.3,
    totalLengthM: 20,
    quantity: 10,
    totalCostPkr: null,
    interpretation: '0.3 m³ · 20 m total length (10 pcs).',
  },
  prose:
    'Ten boards each 2 m × 0.3 m × 0.05 m total 0.3 m³ and 20 m of length.',
} as const;
