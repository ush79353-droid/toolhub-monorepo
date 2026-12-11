/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Female adult with regular exercise',
  inputs: {
    sex: 'female' as const,
    heightValue: '168',
    weightValue: '62',
    ageYears: '25',
    activityId: 'regular' as const,
  },
  outputs: {
    bmrKcal: 1384,
    pal: 1.55,
    maintenanceKcal: 2145.2000000000003,
    formattedMaintenance: '2,145',
  },
  prose:
    'A 25-year-old woman at 168 cm and 62 kg with regular exercise (PAL 1.55) has a Mifflin–St Jeor BMR of 1,384 kcal/day and maintenance calories of about 2,145 kcal/day.',
} as const;
