/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Mifflin–St Jeor TDEE for a lightly active adult male',
  inputs: {
    sex: 'male' as const,
    ageYearsText: '30',
    heightText: '175',
    heightUnit: 'cm' as const,
    weightText: '70',
    weightUnit: 'kg' as const,
    activityId: 'light' as const,
    energyUnit: 'kcal' as const,
  },
  outputs: {
    bmrKcal: 1648.75,
    tdeeKcal: 2308.25,
    bmrDisplay: '1,649',
    tdeeDisplay: '2,308',
    pal: 1.4,
    statusHeadline: 'TDEE ≈ 2,308 kcal/day',
  },
  prose:
    'A 30-year-old male at 175 cm and 70 kg with light activity (PAL 1.4) has an estimated BMR of 1,649 kcal and TDEE of 2,308 kcal/day.',
} as const;
