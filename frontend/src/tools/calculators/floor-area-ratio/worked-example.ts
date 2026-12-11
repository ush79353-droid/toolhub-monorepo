/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Omni FAR example with 1400 built-up at 60% carpet ratio',
  inputs: {
    carpetArea: null,
    builtUpArea: 1400,
    carpetToBuiltUpRatio: 0.6,
    numberOfUnits: 100,
    commonArea: null,
    openSpaceArea: null,
    totalLandArea: 174240,
    indoorArea: null,
    wallsArea: null,
  },
  outputs: {
    carpetArea: 840,
    builtUpArea: 1400,
    carpetToBuiltUpRatioPct: 60,
    totalBuiltUpArea: 140000,
    wallsArea: 560,
    floorAreaRatio: 0.803489,
  },
  prose:
    'With built-up area 1400 at a 60% carpet-to-built-up ratio across 100 units on 174240 land area, carpet area is 840, total built-up is 140000, and FAR is 0.803489.',
} as const;
