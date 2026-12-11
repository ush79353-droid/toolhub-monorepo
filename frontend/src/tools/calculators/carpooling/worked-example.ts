/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Shared trip cost for four people',
  inputs: {
    fuelEconomy: '8',
    fuelEconomyUnit: 'L/100km' as const,
    distance: '120',
    distanceUnit: 'km' as const,
    roundTrip: false,
    fuelPrice: '1.50',
    fuelPriceUnit: 'perL' as const,
    numberOfPeople: '4',
    tolls: '6',
    parking: '2',
    otherExpenses: '0',
    paymentMethod: 'equalSplit' as const,
  },
  outputs: {
    fuelUsedLiters: 9.6,
    fuelCost: 14.4,
    totalTripCost: 22.4,
    costPerPerson: 5.6,
    driverReimbursement: 16.8,
    formattedPrimary: '$5.60',
  },
  prose:
    'A 120 km trip at 8 L/100 km and $1.50/L plus $8 tolls/parking costs $22.40 total; split equally among 4 people that is $5.60 each.',
} as const;
