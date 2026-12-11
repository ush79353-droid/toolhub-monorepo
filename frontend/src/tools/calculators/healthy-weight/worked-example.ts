/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Healthy weight range for 180 cm adult',
  inputs: {
    unitSystem: 'metric' as const,
    heightCm: '180',
    heightFt: '',
    heightIn: '',
  },
  outputs: {
    heightMeters: 1.8,
    minKg: 59.940000000000005,
    maxExclusiveKg: 81,
    formattedRange: '59.94 kg ≤ weight < 81.00 kg',
  },
  prose:
    'For an adult height of 180 cm (1.8 m), the healthy weight range at BMI 18.5 to below 25 is 59.94 kg ≤ weight < 81.00 kg.',
} as const;
