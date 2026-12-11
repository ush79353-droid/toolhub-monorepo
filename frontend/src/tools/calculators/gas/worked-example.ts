/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '250 km trip at 7.5 L/100 km',
  inputs: {
    oneWayDistance: '250',
    distanceUnit: 'km' as const,
    isRoundTrip: false,
    fuelEfficiency: '7.5',
    fuelEfficiencyUnit: 'L/100km' as const,
    fuelPrice: '280',
    fuelPriceUnit: 'perL' as const,
    currency: 'PKR',
    passengers: '3',
    fuelUsedUnit: 'L' as const,
    availableFuel: '40',
    availableFuelUnit: 'L' as const,
    tripsPerWeek: '',
    comparisonEfficiency: '',
    comparisonEfficiencyUnit: 'L/100km' as const,
    consumptionReductionPercent: '',
  },
  outputs: {
    totalDistanceKm: 250,
    fuelRequiredLiters: 18.75,
    totalFuelCost: 5250,
    costPerPerson: 1750,
    costPerKm: 21,
    maximumRangeKm: 533.3333333333334,
    formattedFuelRequired: '18.75 L',
  },
  prose:
    'A 250 km trip at 7.5 L/100 km and PKR 280/L uses 18.75 L, costs 5250 total (1750 per person, 21 per km).',
} as const;
