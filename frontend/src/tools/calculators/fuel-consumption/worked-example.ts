/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1000 km on 75 L',
  inputs: {
    distance: '1000',
    distanceUnit: 'km' as const,
    fuelUsed: '75',
    fuelUsedUnit: 'L' as const,
    fuelEconomy: '',
    fuelEconomyUnit: 'km/L' as const,
    fuelConsumption: '',
    fuelConsumptionUnit: 'L/100km' as const,
    lastEdited: 'distance' as const,
    tripOpen: false,
    fuelPrice: '',
    fuelPriceUnit: 'per-L' as const,
    currency: 'USD' as const,
  },
  outputs: {
    distanceKm: 1000,
    fuelLiters: 75,
    kmPerLiter: 13.333333333333334,
    litersPer100Km: 7.5,
    usMpg: 31.361944400000002,
    impMpg: 37.66412484,
    displayDistance: 1000,
    displayFuel: 75,
    displayEconomy: 13.333333333333334,
    displayConsumption: 7.5,
    tripFuelLiters: 75,
    tripCost: null,
    pricePerLiter: null,
  },
  prose:
    'Driving 1000 km on 75 L of fuel uses 7.5 L/100 km (about 13.333 km/L, or ≈31.36 US mpg).',
} as const;
