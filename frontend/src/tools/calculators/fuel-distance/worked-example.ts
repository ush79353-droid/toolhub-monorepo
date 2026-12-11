/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Distance from 40 L at 15 km/L',
  inputs: {
    efficiency: '15',
    efficiencyUnit: 'km/L' as const,
    quantity: '40',
    quantityUnit: 'L' as const,
    distanceUnit: 'km' as const,
    tripOpen: false,
    fuelPrice: '',
    fuelPriceUnit: 'per-L' as const,
    currency: 'USD' as const,
  },
  outputs: {
    liters: 40,
    kmPerLiter: 15,
    distanceKm: 600,
    distanceMi: 372.82271534240033,
    displayDistance: 600,
  },
  prose:
    'With 40 L of fuel at 15 km/L, the estimated distance is 600 km (372.82271534240033 miles).',
} as const;
