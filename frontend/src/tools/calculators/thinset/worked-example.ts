/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '6 m² floor at 4 mm thinset',
  inputs: {
    areaM2: 6,
    thicknessMm: 4,
    wastagePercent: 10,
    weightPerBagKg: 20,
    costPerBagPkr: 0,
    trowelNote: 'U-notch',
  },
  outputs: {
    areaM2: 6,
    thicknessM: 0.004,
    volumeM3: 0.024,
    wetWeightKg: 57.0768,
    dryWeightKg: 28.5384,
    bagsNeeded: 2,
    totalCostPkr: 0,
    densityKgM3: 2162,
    dryMaterialPercent: 50,
    wastagePercent: 10,
    trowelNote: 'U-notch',
    interpretation: '0.024 m³ · 2 bag(s) · 0 PKR.',
  },
  prose:
    'Covering 6 m² at 4 mm thickness with 10% wastage needs about 28.5384 kg dry thinset, or 2 bags of 20 kg each (0.024 m³ wet volume).',
} as const;
