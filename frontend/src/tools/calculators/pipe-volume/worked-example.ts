/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '15 cm diameter × 6 m pipe of water',
  inputs: {
    innerDiameterCm: 15,
    lengthCm: 600,
  },
  outputs: {
    volumeL: 106.028752,
    volumeM3: 0.10602875,
    densityKgM3: 997,
    massKg: 105.7107,
    interpretation: '106.029 L · 105.71 kg @ 997 kg/m³.',
  },
  prose:
    'A pipe with 15 cm inner diameter and 600 cm length holds 106.028752 L (0.10602875 m³) of water at 997 kg/m³, about 105.7107 kg.',
} as const;
