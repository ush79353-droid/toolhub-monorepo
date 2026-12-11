/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10 m² patio at 50 pavers per m²',
  inputs: {
    widthM: 2,
    lengthM: 5,
    count: 1,
    paversPerM2: 50,
    pricePerPaver: 10,
    installPricePerM2: 100,
  },
  outputs: {
    projectAreaM2: 10,
    paversPerM2: 50,
    paverCount: 500,
    materialCost: 5000,
    installCost: 1000,
    totalCost: 6000,
  },
  prose:
    'A 2 m × 5 m area (10 m²) at 50 pavers/m² needs 500 pavers; at 10 per paver and 100/m² install the total is 6000.',
} as const;
