/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'River rock bed with 5% waste',
  inputs: {
    lengthM: 10,
    widthM: 0.8,
    depthCm: 7.5,
    wastePct: 5,
    pricePerTonne: null,
    pricePerM3: null,
  },
  outputs: {
    densityKgM3: 1425,
    areaM2: 8,
    rawVolumeM3: 0.6,
    volumeM3: 0.63,
    weightKg: 897.75,
    weightT: 0.89775,
    totalCostPkr: null,
    costBasis: null,
  },
  prose:
    'A 10 m × 0.8 m bed at 7.5 cm depth with 5% waste needs 0.63 m³ of river rock, about 0.89775 t at 1,425 kg/m³.',
} as const;
