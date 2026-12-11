/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Metric mileage from 500 km and 25 L',
  inputs: {
    distance: '500',
    distanceUnit: 'km' as const,
    fuelUsed: '25',
    fuelUsedUnit: 'L' as const,
    mileageUnit: 'km/L' as const,
    accordionOpen: false,
    fuelPrice: '',
    fuelPriceUnit: 'per-L' as const,
    currency: 'USD' as const,
    consumptionUnit: 'L/100km' as const,
  },
  outputs: {
    distanceKm: 500,
    distanceMi: 310.685596118667,
    liters: 25,
    kmPerLiter: 20,
    displayMileage: 20,
    litersPer100Km: 5,
    displayConsumption: 5,
  },
  prose:
    'Traveling 500 km on 25 L of fuel gives a mileage of 20 km/L (5 L/100 km).',
} as const;
