/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10 m² wall with 20×100 cm boards and 5% waste',
  inputs: {
    projectAreaM2: 10,
    boardWidthCm: 20,
    boardLengthCm: 100,
    takeWaste: true,
    wastePercent: 5,
    pricePerBoard: 100,
    installPricePerM2: 50,
  },
  outputs: {
    projectAreaM2: 10,
    boardAreaM2: 0.2,
    boardsPerM2: 5,
    boards: 53,
    materialCost: 5300,
    installCost: 500,
    totalCost: 5800,
    interpretation: '10 m² → 53 boards (5 /m², +5% waste).',
  },
  prose:
    'A 10 m² project with 20×100 cm boards and 5% waste needs 53 boards; material 5300 plus install 500 totals 5800.',
} as const;
