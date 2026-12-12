/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Granite slab 50×50×5 cm',
  inputs: {
    shape: 'rectangular' as const,
    lengthM: 0.5,
    widthM: 0.5,
    thicknessM: 0.05,
    quantity: 1,
    densityKgM3: 2650,
    pricePerTonne: null,
  },
  outputs: {
    areaM2: 0.25,
    volumeM3: 0.0125,
    densityKgM3: 2650,
    weightKg: 33.125,
    totalWeightKg: 33.125,
    totalWeightT: 0.033125,
    totalCost: null,
    interpretation: '1 piece(s) · 0.0331 t',
  },
  prose:
    'A 0.5 m × 0.5 m × 0.05 m granite slab at 2650 kg/m³ weighs 33.125 kg (0.033125 t).',
} as const;
