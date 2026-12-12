/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '28 m² custom wall area with 6×1.5 m rolls',
  inputs: {
    projectType: 'custom-area' as const,
    lengthM: null,
    widthM: null,
    heightM: 2.5,
    roomSurfaceAreaM2: 28,
    doorCount: 0,
    doorHeightCm: 200,
    doorWidthCm: 90,
    doorsAreaOverrideM2: 0,
    windowCount: 0,
    windowHeightCm: 120,
    windowWidthCm: 90,
    windowsAreaOverrideM2: 0,
    rollLengthM: 6,
    rollWidthM: 1.5,
    patternRepeatM: 0.01,
    costPerRoll: 1200,
  },
  outputs: {
    grossAreaM2: 28,
    doorsAreaM2: 0,
    windowsAreaM2: 0,
    netAreaM2: 28,
    adjustedHeightM: 2.5,
    adjustedRoomAreaM2: 28,
    rolls: 4,
    totalCost: 4800,
    interpretation: '4 rolls for 28 m² adjusted wall area.',
  },
  prose:
    'For 28 m² of net wall area at 2.5 m height with 6×1.5 m rolls, you need 4 rolls (adjusted area 28 m²), costing 4,800 at 1,200 per roll.',
} as const;