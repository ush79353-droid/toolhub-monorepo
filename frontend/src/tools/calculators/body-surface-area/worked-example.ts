/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'BSA for 155 lb at 5′9″',
  inputs: {
    sex: 'male' as const,
    weightText: '155',
    weightUnit: 'lb' as const,
    heightFt: '5',
    heightIn: '9',
    heightCm: '',
    heightSource: 'imperial' as const,
  },
  outputs: {
    weightKg: 70.30681735,
    heightCm: 175.26,
    mosteller: 1.8500730322492227,
    formattedMosteller: '1.85',
  },
  prose:
    'At 155 lb and 5′9″ (≈70.3068 kg · 175.26 cm), Mosteller BSA is 1.85 m².',
} as const;
