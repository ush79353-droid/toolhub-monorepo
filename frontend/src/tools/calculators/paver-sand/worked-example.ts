/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10 m² bedding sand at 5 cm depth',
  inputs: {
    areaM2: 10,
    depthCm: 5,
    densityKgPerM3: 1602,
    pricePerTonne: 2000,
    pricePerM3: null,
  },
  outputs: {
    areaM2: 10,
    volumeM3: 0.5,
    weightTonnes: 0.801,
    totalCost: 1602,
  },
  prose:
    'A 10 m² area with 5 cm of sand at 1602 kg/m³ needs 0.5 m³ (0.801 t); at 2000 per tonne the cost is 1602.',
} as const;
