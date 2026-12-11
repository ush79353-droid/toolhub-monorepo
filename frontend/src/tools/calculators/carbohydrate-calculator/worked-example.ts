/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Male 25y, 180 cm, 60 kg, light activity (Mifflin–St Jeor)',
  inputs: {
    unitSystem: 'metric' as const,
    ageYearsText: '25',
    sex: 'male' as const,
    heightCm: '180',
    weightKg: '60',
    heightFt: '5',
    heightIn: '11',
    weightLb: '132',
    otherHeight: '180',
    otherHeightUnit: 'cm' as const,
    otherWeight: '60',
    otherWeightUnit: 'kg' as const,
    activityId: 'light' as const,
    equation: 'mifflin' as const,
    settingsOpen: false,
    isSubmitted: true,
  },
  outputs: {
    maintenanceKcalPerDay: 2487.75,
    carbGramsAt50Percent: 310.96875,
    equationLabel: 'Mifflin–St Jeor',
    statusDetail:
      'Maintenance ≈ 2,488 kcal/day (Light: exercise 1–3 times/week). 4 kcal/g carbohydrate.',
  },
  prose:
    'A 25-year-old male at 180 cm and 60 kg with light activity has maintenance ≈ 2487.75 kcal/day; at 50% carbohydrate that is 310.96875 g/day.',
} as const;
