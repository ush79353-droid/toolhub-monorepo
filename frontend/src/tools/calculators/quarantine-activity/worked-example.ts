/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Maintenance calories at PAL 1.5',
  inputs: {
    sex: 'female' as const,
    ageYearsText: '30',
    heightText: '170',
    heightUnit: 'cm' as const,
    weightText: '65',
    weightUnit: 'kg' as const,
    work: 1,
    home: 1,
    exercise: 1,
  },
  outputs: {
    pal: 1.5,
    palDisplay: '1.5',
    maintenanceKcalPerDay: 2102.25,
    maintenanceDisplay: '2,102',
  },
  prose:
    'A 30-year-old female, 170 cm and 65 kg, with work/home/exercise levels 1+1+1 (PAL 1.5) has a maintenance estimate of 2,102 kcal/day (2102.25).',
} as const;
