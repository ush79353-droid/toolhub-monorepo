/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '100m × 100m field at 50×75 cm spacing',
  inputs: {
    fieldLengthM: 100,
    fieldWidthM: 100,
    plantSpacingCm: 50,
    rowSpacingCm: 75,
    walkwayCm: 0,
    plantsPerStand: 1,
  },
  outputs: {
    fieldAreaM2: 10000,
    fieldAreaHa: 1,
    plantPopulation: 26666.67,
    plantPopulationPerAcre: 10791.62,
  },
  prose:
    'A 100 m × 100 m field (10000 m²) with 50 cm plant spacing, 75 cm row spacing, no walkway, and 1 plant per stand holds about 26666.67 plants (10791.62 per acre).',
} as const;
