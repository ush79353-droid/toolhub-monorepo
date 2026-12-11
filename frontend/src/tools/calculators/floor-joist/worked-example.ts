/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Joist cost with 5% waste',
  inputs: {
    lengthM: 4,
    widthM: 3.048,
    thicknessCm: 3.81,
    spacingCm: 40.64,
    priceFloor: 1000,
    priceEnd: 800,
    wastePct: 5,
  },
  outputs: {
    joistQty: 9,
    endJoistQty: 2,
    purchaseJoists: 10,
    purchaseEnds: 3,
    totalCost: 12400,
  },
  prose:
    'A 4 m × 3.048 m floor with 3.81 cm joists at 40.64 cm spacing needs 9 joists and 2 ends; with 5% waste at 1000/800 each, purchase 10+3 for a total cost of 12400.',
} as const;
