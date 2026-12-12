/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10×3 m wall with one door, 5% waste',
  inputs: {
    surface: 'wall' as const,
    heightM: 3,
    widthM: 10,
    doorCount: 1,
    doorHeightM: 2,
    doorWidthM: 0.9,
    windowCount: 0,
    windowHeightM: 1.2,
    windowWidthM: 0.9,
    wastePercent: 5,
    unitPricePerM2: 100,
  },
  outputs: {
    grossAreaM2: 30,
    doorAreaM2: 1.8,
    windowAreaM2: 0,
    netAreaM2: 28.2,
    sidingNeededM2: 29.61,
    totalPrice: 2961,
  },
  prose:
    'A 10×3 m wall with one 2.0×0.9 m door has 28.2 m² net area; with 5% waste you need 29.61 m² of siding, totaling 2961 at 100 per m².',
} as const;
