/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '5×2.5 m single wall with 5% waste',
  inputs: {
    wallType: 'single' as const,
    wallLengthM: 5,
    wallHeightM: 2.5,
    brickLengthM: 0.2,
    brickHeightM: 0.1,
    brickWidthM: 0.1,
    mortarJointM: 0.01,
    wastePercent: 5,
    pricePerBrick: null,
  },
  outputs: {
    wallAreaM2: 12.5,
    brickFaceM2: 0.0231,
    layers: 1,
    bricksNeeded: 542,
    wastePercent: 5,
    totalBricks: 570,
    pricePerBrick: null,
    totalCost: null,
    interpretation: '542 bricks needed (1 layer); 570 with 5% waste.',
  },
  prose:
    'A 5 m × 2.5 m single wall with 200×100×100 mm bricks and 10 mm joints needs 542 bricks, or 570 with 5% waste.',
} as const;
