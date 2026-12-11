/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Split 2,000 kcal across three meals',
  inputs: {
    caloriesPerDay: '2000',
    calculateRequiredCalories: false,
    mealsPerDay: 'three' as const,
    sex: 'female' as const,
    ageYears: '',
    heightValue: '',
    heightUnit: 'cm' as const,
    weightValue: '',
    weightUnit: 'kg' as const,
    activityId: 'none' as const,
  },
  dailyKcalOverride: 2000,
  outputs: {
    dailyKcal: 2000,
    formattedDaily: '2,000',
    mealsPerDay: 'three' as const,
    mealsPerDayLabel: 'Three',
    rows: [
      {
        id: 'breakfast',
        label: 'Breakfast',
        centerPct: 32.5,
        centerKcal: 650,
        minKcal: 600,
        maxKcal: 700,
        formattedCenter: '650',
        formattedRange: '600–700',
      },
      {
        id: 'lunch',
        label: 'Lunch',
        centerPct: 37.5,
        centerKcal: 750,
        minKcal: 700,
        maxKcal: 800,
        formattedCenter: '750',
        formattedRange: '700–800',
      },
      {
        id: 'dinner',
        label: 'Dinner',
        centerPct: 30,
        centerKcal: 600,
        minKcal: 500,
        maxKcal: 700,
        formattedCenter: '600',
        formattedRange: '500–700',
      },
    ],
    fromMaintenance: false,
    maintenanceKcal: null,
    maintenanceExplanation: null,
    explanation:
      '2,000 kcal/day split across three meals: Breakfast 650 kcal; Lunch 750 kcal; Dinner 600 kcal.',
  },
  prose:
    'A 2,000 kcal daily budget across three meals is about 650 kcal at breakfast, 750 kcal at lunch, and 600 kcal at dinner.',
} as const;
