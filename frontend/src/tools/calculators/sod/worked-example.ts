/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10×5 m lawn, 10% waste, PKR 500/m²',
  inputs: {
    lengthM: '10',
    widthM: '5',
    wastePercent: '10',
    rollLengthM: '2',
    rollWidthM: '0.5',
    pricePerM2Pkr: '500',
  },
  outputs: {
    fieldAreaM2: 50,
    areaWithWasteM2: 55,
    rollAreaM2: 1,
    rollsNeeded: 55,
    totalCostPkr: 27500,
  },
  prose:
    'A 10×5 m lawn is 50 m²; with 10% waste that is 55 m², needing 55 rolls of 2×0.5 m at PKR 500/m² for a total cost of PKR 27,500.',
} as const;
