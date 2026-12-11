/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Metric fuel consumption from odometer and liters',
  inputs: {
    tab: 'metric' as const,
    currentOdometer: 18900,
    previousOdometer: 18300,
    distanceUnit: 'km' as const,
    fuelAdded: 50,
    fuelUnit: 'L' as const,
    fuelPrice: 1,
  },
  outputs: {
    distance: 600,
    litersPer100Km: 8.333333321523787,
    primaryValue: 8.333333321523787,
    primaryUnit: 'L/100km',
    fuelCost: 50,
    summaryText: 'Estimated Fuel Consumption: 8.33333 L/100km',
  },
  prose:
    'Driving from 18300 km to 18900 km (600 km) on 50 L of fuel uses 8.333333321523787 L/100km.',
} as const;
