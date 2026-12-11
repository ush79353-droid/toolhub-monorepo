/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Grams to liters at water density',
  inputs: {
    grams: 100,
    densityKgPerM3: 1000,
  },
  outputs: {
    liters: 0.1,
  },
  prose:
    'At a density of 1000 kg/m³, 100 grams equals 0.1 liters.',
} as const;
