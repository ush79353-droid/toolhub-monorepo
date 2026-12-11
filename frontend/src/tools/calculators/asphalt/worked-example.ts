/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Omni sample driveway asphalt tonnage',
  inputs: {
    lengthM: 7,
    widthM: 6,
    thicknessCm: 5,
    densityKgM3: 2300,
    costPerTonnePkr: 120,
  },
  outputs: {
    areaM2: 42,
    volumeM3: 2.1,
    weightT: 4.83,
    totalCostPkr: 579.6,
    interpretation: '2.1 m³ · 4.83 t · 579.6 PKR.',
  },
  prose:
    'A 7 × 6 m area with 5 cm thickness at 2300 kg/m³ needs 2.1 m³ (4.83 t) of asphalt, costing 579.6 PKR at 120 PKR/t.',
} as const;
