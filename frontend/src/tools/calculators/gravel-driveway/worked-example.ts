/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '100 m × 3 m driveway at 15 cm depth',
  inputs: {
    lengthM: 100,
    widthM: 3,
    depthCm: 15,
    pricePerM3: 20,
  },
  outputs: {
    areaM2: 300,
    volumeM3: 45,
    densityTPerM3: 1.25,
    weightT: 56.25,
    pricePerM3: 20,
    totalCost: 900,
    interpretation: '45 m³ · 56.25 t · cost 900.',
  },
  prose:
    'A 100 m × 3 m driveway at 15 cm depth needs 45 m³ of gravel (56.25 t at 1.25 t/m³), costing 900 at 20 per m³.',
} as const;
