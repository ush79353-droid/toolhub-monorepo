/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Rectangular tablecloth with drop',
  inputs: {
    lengthMm: 1800,
    widthMm: 900,
    dropMm: 200,
  },
  outputs: {
    lengthMm: 2200,
    widthMm: 1300,
    areaMm2: 2860000,
  },
  prose:
    'A 180×90 cm rectangular table with a 20 cm drop needs a 220×130 cm tablecloth (28,600 cm²).',
} as const;
