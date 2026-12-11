/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Female, 25, light activity (Lisa fixture)',
  inputs: {
    sex: 'female' as const,
    ageYears: '25',
    heightValue: '168',
    heightUnit: 'cm' as const,
    weightValue: '62',
    weightUnit: 'kg' as const,
    activityId: 'light' as const,
  },
  outputs: {
    bmrKcal: 1384,
    tdeeKcal: 1937.6,
    pal: 1.4,
    formattedBmr: '1,384',
    formattedTdee: '1,938',
  },
  prose:
    'A 25-year-old female at 168 cm and 62 kg with light activity (PAL 1.4) has a Mifflin–St Jeor BMR of 1,384 kcal/day and a TDEE of about 1,938 kcal/day.',
} as const;
