/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Male 30y, 175 cm, 70 kg BMR',
  inputs: {
    sex: 'male',
    ageYearsText: '30',
    heightText: '175',
    heightUnit: 'cm',
    weightText: '70',
    weightUnit: 'kg',
  },
  outputs: {
    bmrKcalPerDay: 1695.6670000000001,
    bmrDisplay: '1,696',
  },
  prose:
    'A 30-year-old male at 175 cm and 70 kg has a revised Harris–Benedict BMR of about 1,696 kcal/day (1695.667).',
} as const;
