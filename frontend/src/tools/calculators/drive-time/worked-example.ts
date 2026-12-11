/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '300 km at 60 km/h with a 45 min break',
  inputs: {
    distance: '300',
    distanceUnit: 'km' as const,
    averageSpeed: '60',
    speedUnit: 'km/h' as const,
    breakDuration: '45',
    breakUnit: 'min' as const,
    scheduleMode: 'arrivalFromDeparture' as const,
    departureLocal: '2026-11-28T10:00',
    arrivalLocal: '',
    fuelEfficiency: '7',
    fuelEfficiencyUnit: 'L/100km' as const,
    fuelPrice: '280',
    fuelPriceUnit: 'perL' as const,
    currency: 'PKR' as const,
    parkingCost: '200',
    tollCost: '500',
    otherExpenses: '100',
    passengers: '4',
  },
  outputs: {
    distanceKm: 300,
    averageSpeedKmh: 60,
    drivingTimeHours: 5,
    breakHours: 0.75,
    totalTripHours: 5.75,
    drivingTimeLabel: '5 h 0 min',
    breakTimeLabel: '45 min',
    totalTripLabel: '5 h 45 min',
    fuelUsedLiters: 21,
    fuelCost: 5880,
    additionalExpenses: 800,
    totalTripCost: 6680,
    costPerPerson: 1670,
    costPerKm: 22.266666666666666,
  },
  prose:
    'A 300 km trip at 60 km/h with a 45 min break takes 5 h 45 min total, uses 21 L of fuel, and costs PKR 6,680 (PKR 1,670 per person for 4 passengers).',
} as const;
