/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Concrete 1:5:10 mix for 0.008 m³ wet volume',
  inputs: {
    mixKind: 'concrete' as const,
    wetVolumeM3: 0.008,
    dryRatio: 1.54,
    wastePct: 0,
    concreteMixId: '1:5:10' as const,
    mortarMixId: '1:3' as const,
    cementDensityKgM3: 1440,
    bagSizeKg: 50,
    waterCementRatio: 0.5,
  },
  outputs: {
    dryVolumeM3: 0.01232,
    totalVolumeM3: 0.01232,
    cementVolumeM3: 0.00077,
    cementWeightKg: 1.1088,
    bagsNeeded: 1,
    sandVolumeM3: 0.00385,
    gravelVolumeM3: 0.0077,
    waterWeightKg: 0.5544,
    mixLabel: '1:5:10 (5.0 MPa or 725 psi)',
  },
  prose:
    'For 0.008 m³ wet concrete at a 1:5:10 mix (dry ratio 1.54, no waste), you need 0.00077 m³ (1.1088 kg) of cement — 1 bag of 50 kg.',
} as const;
