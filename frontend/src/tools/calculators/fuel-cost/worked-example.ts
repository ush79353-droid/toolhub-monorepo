/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Round-trip fuel cost at 7.5 L/100 km',
  inputs: {
    oneWayDistance: '150',
    distanceUnit: 'km' as const,
    isRoundTrip: true,
    fuelPrice: '280',
    fuelPriceUnit: 'perL' as const,
    currency: 'PKR' as const,
    fuelEfficiency: '7.5',
    fuelEfficiencyUnit: 'L/100km' as const,
    useEstimatedEfficiency: false,
    vehicleEstimate: 'custom' as const,
    fuelUsedUnit: 'L' as const,
    passengers: '1',
  },
  outputs: {
    totalDistanceKm: 300,
    fuelUsedLiters: 22.5,
    totalFuelCost: 6300,
    costPerKm: 21,
    costPerMile: 33.796224,
    economyL100: 7.5,
    pricePerLiter: 280,
    formattedFuelUsed: '22.50 L',
    formattedFuelCost: 'PKR\u00a06,300.00',
  },
  prose:
    'A 150 km one-way round trip (300 km total) at 7.5 L/100 km and PKR 280 per liter uses 22.5 L and costs PKR 6,300.00.',
} as const;
