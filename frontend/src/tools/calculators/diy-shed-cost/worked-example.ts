/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Slanted-roof shed cost sample',
  inputs: {
    roofType: 'slanted' as const,
    widthM: 1.5,
    lengthM: 2,
    wallHeightM: 2.4,
    roofRiseM: 0.6,
    overhangM: 0.4,
    priceFloor: 1000,
    priceWall: 500,
    priceRoof: 800,
  },
  outputs: {
    rafterSpanM: 2.4772,
    floorAreaM2: 3,
    wallAreaM2: 17.7,
    roofAreaM2: 6.9361,
    costFloor: 3000,
    costWall: 8850,
    costRoof: 5548.87,
    totalCost: 17398.87,
    interpretation:
      'Floor 3 m², walls 17.7 m², roof 6.94 m² (rafter 2.477 m).',
  },
  prose:
    'A 1.5×2 m slanted shed (wall 2.4 m, rise 0.6 m, overhang 0.4 m) has floor 3 m², walls 17.7 m², roof 6.9361 m², and total cost 17398.87 at the sample prices.',
} as const;
