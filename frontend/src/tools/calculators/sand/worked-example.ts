/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Sand volume and weight for a 10×0.8 m bed',
  inputs: {
    lengthM: 10,
    widthM: 0.8,
    depthCm: 7.5,
    wastePct: 0,
    pricePerTonne: null,
    pricePerM3: null,
  },
  outputs: {
    densityKgM3: 1601.948,
    areaM2: 8,
    rawVolumeM3: 0.6,
    volumeM3: 0.6,
    weightKg: 961.1688,
    weightT: 0.961169,
    totalCostPkr: null,
    costBasis: null,
    interpretation: '0.6 m³ needed · 0.961 t.',
  },
  prose:
    'A 10 m by 0.8 m area at 7.5 cm depth with no waste needs 0.6 m³ of sand weighing 961.1688 kg (0.961169 t).',
} as const;
