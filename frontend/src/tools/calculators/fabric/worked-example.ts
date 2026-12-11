/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '12 pieces on 60 in fabric',
  inputs: {
    fabricWidthMm: 1524,
    pieceWidthMm: 304.8,
    pieceLengthMm: 457.2,
    numberOfPieces: 12,
    allowRotation: false,
    cuttingGapMm: 0,
    edgeAllowanceMm: 0,
    shrinkagePercent: 0,
    extraFabricPercent: 0,
  },
  outputs: {
    usableFabricWidthMm: 1524,
    piecesAcross: 5,
    rowsRequired: 3,
    piecesInLastRow: 2,
    baseFabricLengthMm: 1371.6,
    adjustedFabricLengthMm: 1371.6,
    fabricMeters: 1.3716,
    fabricYards: 1.5,
    utilizationPercent: 80,
    isRotated: false,
  },
  prose:
    'On 60 in fabric with 12×18 in pieces and no gaps, 12 pieces fit 5 across in 3 rows, needing 1.5 yd (1.3716 m) of length at about 80% utilization.',
} as const;
