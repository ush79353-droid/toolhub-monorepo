/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Boer lean body mass for an adult male',
  inputs: {
    sex: 'male' as const,
    weightText: '75',
    weightUnit: 'kg' as const,
    heightText: '180',
    heightUnit: 'cm' as const,
    resultUnit: 'kg' as const,
  },
  outputs: {
    weightKg: 75,
    heightCm: 180,
    leanKg: 59.385000000000005,
    formattedLean: '59.385',
  },
  prose:
    'For a male weighing 75 kg at 180 cm, Boer lean body mass is 59.385 kg.',
} as const;
