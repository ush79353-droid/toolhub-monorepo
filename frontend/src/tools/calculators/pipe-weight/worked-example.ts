/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10 cm OD, 1 cm wall, 10 m steel pipe',
  inputs: {
    densityGCm3: 7.85,
    outerDiameterCm: 10,
    innerDiameterCm: null,
    wallThicknessCm: 1,
    lengthM: 10,
    quantity: 1,
  },
  outputs: {
    innerDiameterCm: 8,
    volumeCm3: 28274.3339,
    volumeM3: 0.028274334,
    linearDensityKgM: 22.195352,
    weightPerPipeKg: 221.9535,
    totalWeightKg: 221.9535,
    interpretation: '221.95 kg/pipe · 22.195 kg/m.',
  },
  prose:
    'A 10 m pipe with 10 cm outer diameter, 1 cm wall, and density 7.85 g/cm³ weighs 221.9535 kg (22.195352 kg/m).',
} as const;
