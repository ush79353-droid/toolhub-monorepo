/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'All-electric short-trip month',
  inputs: {
    rangeKm: 40.2336,
    kwhPer100Mi: 25,
    l100GasOnly: 4.355825611111111,
    shortTripKm: 20,
    shortTripsPerMonth: 20,
    longTripKm: 0,
    longTripsPerMonth: 0,
    gasPricePkrPerL: 280,
    electricityPkrPerKwh: 40,
    regularL100: 8,
  },
  outputs: {
    batteryKmPerMonth: 400,
    gasKmPerMonth: 0,
    yourL100: 1.74,
    phevMonthlyCostPkr: 2485.48,
    monthlySavingsPkr: 6474.52,
  },
  prose:
    'Twenty 20 km short trips in a month with a 40.2336 km electric range use 400 km on battery only, blend to about 1.74 L/100 km, cost 2485.48 PKR, and save 6474.52 PKR versus an 8 L/100 km car.',
} as const;
