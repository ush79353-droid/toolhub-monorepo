/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '3 m × 5 m wall with 5 cm boards',
  inputs: {
    wallWidthM: 3,
    wallHeightM: 5,
    boardWidthM: 0.05,
    spacingM: 0.08,
    doorCount: 0,
    doorWidthM: 0,
    doorHeightM: 0,
    windowCount: 0,
    windowWidthM: 0,
    windowHeightM: 0,
    furringOcM: 0.6,
    trimCount: 2,
  },
  outputs: {
    boards: 24,
    battens: 23,
    boardMaterialM: 120,
    battenMaterialM: 115,
    furringRows: 9,
    furringMaterialM: 27,
    trimMaterialM: 6,
    wallAreaM2: 15,
    netAreaM2: 15,
  },
  prose:
    'A 3 m × 5 m wall with 5 cm boards and 8 cm spacing needs 24 boards and 23 battens (120 m / 115 m of material), plus 9 furring rows and 6 m of trim.',
} as const;
