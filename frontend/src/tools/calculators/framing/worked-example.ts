/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '8 m wall at 40 cm OC with 15% waste',
  inputs: {
    wallLengthM: 8,
    ocSpacingCm: 40,
    wastePercent: 15,
    pricePerStud: 100,
  },
  outputs: {
    wallLengthM: 8,
    ocSpacingM: 0.4,
    studsNeeded: 21,
    purchaseStuds: 25,
    wastePercent: 15,
    pricePerStud: 100,
    totalCostPkr: 2500,
  },
  prose:
    'An 8 m wall on 40 cm OC needs 21 studs; with 15% waste buy 25 studs for 2500 PKR at 100 PKR each.',
} as const;
