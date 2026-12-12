/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10×0.8 m walkway at 7.5 cm depth',
  inputs: {
    lengthM: 10,
    widthM: 0.8,
    depthCm: 7.5,
    pricePerTonne: null,
    pricePerM3: null,
  },
  outputs: {
    densityKgM3: 1788,
    areaM2: 8,
    volumeM3: 0.6,
    weightKg: 1072.8,
    weightT: 1.0728,
    totalCostPkr: null,
    costBasis: null,
  },
  prose:
    'A 10×0.8 m walkway at 7.5 cm depth needs 0.6 m³ of pea gravel, about 1072.8 kg (1.0728 t).',
} as const;
