/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Male 30y, 180 cm, 80 kg, light activity',
  inputs: {
    sex: 'male' as const,
    ageYearsText: '30',
    heightText: '180',
    heightUnit: 'cm' as const,
    weightText: '80',
    weightUnit: 'kg' as const,
    activity: 'light_sedentary' as const,
    stress: 'none' as const,
    temperature: 'normal' as const,
    energyUnit: 'kcal_day' as const,
  },
  outputs: {
    beeKcalPerDay: 1853.632,
    teeKcalPerDay: 2224.3584,
    beeDisplay: '1,854',
    teeDisplay: '2,224',
  },
  prose:
    'A 30-year-old man at 180 cm and 80 kg has a revised Harris–Benedict BEE of 1853.632 kcal/day and TEE of 2224.3584 kcal/day with light/sedentary activity.',
} as const;
