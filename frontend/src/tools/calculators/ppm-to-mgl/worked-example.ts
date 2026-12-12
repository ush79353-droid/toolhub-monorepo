/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '100 ppm in water-density solution',
  inputs: {
    ppm: 100,
    densityKgM3: 1000,
  },
  outputs: {
    mgL: 100,
  },
  prose:
    '100 mass-based ppm in a solution with density 1000 kg/m³ equals 100 mg/L.',
} as const;
