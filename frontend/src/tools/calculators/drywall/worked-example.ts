/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '5×4×2.5 m room with ceiling and 10% waste',
  inputs: {
    lengthM: 5,
    widthM: 4,
    heightM: 2.5,
    includeCeiling: true,
    slopeBaseM: 0,
    slopeHeightM: 0,
    slopeCount: 0,
    doorCount: 0,
    doorHeightCm: 200,
    doorWidthCm: 90,
    windowCount: 0,
    windowHeightCm: 120,
    windowWidthCm: 90,
    panelAreaM2: 2.97289728,
    wastePercent: 10,
    costPerPanel: 1000,
  },
  outputs: {
    grossAreaM2: 65,
    openingsAreaM2: 0,
    netAreaM2: 65,
    panelAreaM2: 2.9729,
    panels: 25,
    totalCost: 25000,
    interpretation: '25 panels for 65 m² net (10% waste).',
  },
  prose:
    'A 5×4×2.5 m room with ceiling has 65 m² net drywall area; with 10% waste and 4×8 ft panels you need 25 panels at a total cost of 25000.',
} as const;
