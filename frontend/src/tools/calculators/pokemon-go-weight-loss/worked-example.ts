/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Ten 2 km eggs at 5 km/h for 70 kg',
  inputs: {
    weightKg: 70,
    eggTypeKm: 2,
    eggCount: 10,
    speedKmh: 5,
  },
  outputs: {
    distanceKm: 20,
    timeHours: 4,
    calories: 1144.556,
    weightLostKg: 0.1486436363636364,
  },
  prose:
    'Hatching ten 2 km eggs at 5 km/h for a 70 kg walker covers 20 km in 4 hours, burns about 1144.556 kcal, and estimates roughly 0.1486 kg of fat loss.',
} as const;
