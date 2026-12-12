/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Male RMR at 30 years, 180 cm, 80 kg',
  inputs: {
    sex: 'male' as const,
    ageYearsText: '30',
    heightText: '180',
    heightUnit: 'cm' as const,
    weightText: '80',
    weightUnit: 'kg' as const,
  },
  outputs: {
    rmrKcalPerDay: 2050.9995,
    rmrDisplay: '2,051',
  },
  prose:
    'A 30-year-old male at 180 cm and 80 kg has an estimated RMR of 2,051 kcal/day (Harris–Benedict × TEF 1.1).',
} as const;
