/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Picket fence one side transparent stain',
  inputs: {
    fenceType: 'picket' as const,
    lengthM: 20,
    heightM: 1.5,
    sides: 'one' as const,
    finish: 'transparent' as const,
    coverageM2PerL: 8,
    pricePerL: 500,
  },
  outputs: {
    faceAreaM2: 30,
    stainAreaM2: 30,
    coats: 1,
    liters: 3.75,
    totalCost: 1875,
    interpretation: '3.75 L of stain for 30 m² (1 coat).',
  },
  prose:
    'A 20 m × 1.5 m picket fence stained on one side with transparent finish needs 3.75 L at 8 m²/L coverage, costing 1875 at 500 per liter.',
} as const;
