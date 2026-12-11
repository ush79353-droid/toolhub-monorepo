/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Male low-active adult EER',
  inputs: {
    sex: 'male' as const,
    ageYears: 30,
    heightM: 1.65,
    weightKg: 68,
    activity: 'low_active' as const,
  },
  outputs: {
    eerKcalPerDay: 2565.2642000000005,
    display: '2,565',
  },
  prose:
    'A 30-year-old male at 1.65 m and 68 kg with low-active PA has an adult EER of about 2,565 kcal/day.',
} as const;
