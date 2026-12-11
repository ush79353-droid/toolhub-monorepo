/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Arabian horse weight from tape measures',
  inputs: {
    horseType: 'arabian' as const,
    heightCm: 150,
    neckCm: 90,
    girthCm: 180,
    lengthCm: 160,
  },
  outputs: {
    horseType: 'arabian' as const,
    actualWeightKg: 455.16,
    idealWeightKg: 467,
    interpretation: 'Estimated ≈ 455.2 kg; ideal ≈ 467 kg (arabian).',
  },
  prose:
    'An Arabian horse measured at 150 cm height, 90 cm neck, 180 cm girth, and 160 cm length estimates about 455.16 kg actual weight versus an ideal of 467 kg.',
} as const;
