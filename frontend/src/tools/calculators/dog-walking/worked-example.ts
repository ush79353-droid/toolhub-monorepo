/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Leisurely 60-minute walk at 70 kg',
  inputs: {
    pace: 'leisurely' as const,
    weightKg: 70,
    walkMinutes: 60,
    playActivity: 'none' as const,
    playMinutes: 0,
  },
  outputs: {
    caloriesPerDay: 220.5,
    caloriesPerWeek: 1543.5,
    caloriesPerMonth: 6706.875,
    caloriesPerYear: 80482.5,
    formattedCaloriesPerDay: '221',
    formattedCaloriesPerWeek: '1,544',
    formattedCaloriesPerMonth: '6,707',
    formattedCaloriesPerYear: '80,483',
    walkMinutesPerDay: 60,
    annualHoursOutside: 365,
    formattedAnnualHoursOutside: '365',
    dailyDurationLabel: '1 hour',
    walkMet: 3,
    playMet: null,
    playMinutes: 0,
  },
  prose:
    'A leisurely 60-minute walk at 70 kg burns about 221 kcal per day (220.5), or roughly 80,483 kcal over a year with 365 hours outdoors.',
} as const;
