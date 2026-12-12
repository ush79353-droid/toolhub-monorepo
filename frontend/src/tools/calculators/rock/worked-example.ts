/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Rectangular gravel fill without waste',
  inputs: {
    lengthM: 4,
    widthM: 2,
    depthCm: 10,
    wastePct: 0,
    pricePerTonne: null,
  },
  outputs: {
    densityKgM3: 1800,
    areaM2: 8,
    volumeM3: 0.8,
    weightKg: 1440,
    weightT: 1.44,
    finalWeightKg: 1440,
    finalWeightT: 1.44,
    totalCostPkr: null,
    interpretation: '0.8 m³ · 1.44 t.',
  },
  prose:
    'A 4 m by 2 m bed filled 10 cm deep needs 0.8 m³ of rock gravel weighing 1.44 t (1,440 kg) with no waste allowance.',
} as const;
