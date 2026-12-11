/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '4×3×2.5 m room with one door and one window',
  inputs: {
    lengthM: 4,
    widthM: 3,
    ceilingHeightM: 2.5,
    doorHeightCm: 200,
    doorWidthCm: 90,
    doorCount: 1,
    windowHeightCm: 90,
    windowWidthCm: 60,
    windowCount: 1,
    coats: 1,
    efficiencyM2PerL: 16,
    pricePerL: 1000,
  },
  outputs: {
    wallAreaM2: 35,
    doorAreaM2: 1.8,
    windowAreaM2: 0.54,
    paintAreaM2: 32.66,
    paintLiters: 2.0413,
    totalCost: 2041.25,
    interpretation: 'Paint 32.66 m² over 1 coat(s) → 2.04 L.',
  },
  prose:
    'A 4×3×2.5 m room with one door and one window needs about 2.0413 L of paint for one coat (32.66 m² net), costing 2041.25 at 1000 per liter.',
} as const;
