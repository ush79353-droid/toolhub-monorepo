/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Female light activity maintenance calories',
  inputs: {
    sex: 'female' as const,
    ageYears: '50',
    heightValue: '165',
    heightUnit: 'cm' as const,
    weightValue: '65',
    weightUnit: 'kg' as const,
    activityId: 'light' as const,
  },
  outputs: {
    bmrKcal: 1270.25,
    tdeeKcal: 1778.35,
    pal: 1.4,
    activityLabel: 'Light exercise 1–2 times/week',
    formattedTdee: '1,778',
    formattedBmr: '1,270',
  },
  prose:
    'A 50-year-old woman at 165 cm and 65 kg with light exercise 1–2 times/week has BMR ≈ 1,270 kcal/day and maintenance intake ≈ 1,778 kcal/day (PAL 1.4).',
} as const;
