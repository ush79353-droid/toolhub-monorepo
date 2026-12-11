/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '45-minute run at 6 mph',
  inputs: {
    activityId: 'run-60',
    activityLabel: 'Running, 6 mph (10 min/mile)',
    met: 9.8,
    weightKg: 70,
    durationMinutes: 45,
    usedDistanceMode: false,
    distanceMiles: null,
  },
  outputs: {
    caloriesKcal: 540.225,
    caloriesPerHour: 720.3,
    formattedCalories: '540',
    formattedCaloriesPerHour: '720',
    formattedDuration: '45 min',
  },
  prose:
    'A 70 kg person running 6 mph (MET 9.8) for 45 minutes burns about 540 kcal (≈720 kcal/hour).',
} as const;
