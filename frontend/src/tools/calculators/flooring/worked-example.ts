/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '5×4 m room with 5% waste',
  inputs: {
    lengthM: 5,
    widthM: 4,
    wastePercent: 5,
    pricePerM2: 1000,
  },
  outputs: {
    roomAreaM2: 20,
    materialAreaM2: 21,
    totalCostPkr: 21000,
  },
  prose:
    'A 5 m × 4 m room is 20 m²; with 5% waste the material area is 21 m², and at 1000 PKR/m² the total cost is 21000 PKR.',
} as const;
