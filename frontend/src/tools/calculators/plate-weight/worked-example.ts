/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Lead plate 0.8×2.4 m × 5 mm',
  inputs: {
    densityKgM3: 11340,
    shape: 'rectangular' as const,
    lengthCm: 80,
    widthCm: 240,
    diameterCm: null,
    thicknessCm: 0.5,
    quantity: 1,
  },
  outputs: {
    volumeCm3: 9600,
    weightPerPlateKg: 108.864,
    totalWeightKg: 108.864,
  },
  prose:
    'A rectangular lead plate 80×240 cm at 0.5 cm thick (density 11,340 kg/m³) weighs 108.864 kg.',
} as const;
