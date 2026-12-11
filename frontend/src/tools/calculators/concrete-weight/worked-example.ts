/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '15 m³ of Portland concrete',
  inputs: {
    volumeM3: 15,
    densityKgM3: 2300,
    densityOverridden: false,
    materialId: 'portland',
  },
  outputs: {
    weightKg: 34500,
    densityKgM3: 2300,
    densityOverridden: false,
    interpretation: '34500 kg for 15 m³ of Portland.',
  },
  prose:
    'At a Portland density of 2300 kg/m³, 15 m³ of concrete weighs 34500 kg.',
} as const;
