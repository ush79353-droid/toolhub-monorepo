/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '8-week car commute silver lining',
  inputs: {
    durationDays: 56,
    selectedBenefits: ['ecological', 'time', 'financial'] as const,
    commuteMethod: 'car' as const,
    commuteDaysPerWeek: 5,
    dailyRoundTripMinutes: 60,
    oneWayDistanceKm: 15,
    congestion: 'moderate' as const,
    engineType: 'petrol' as const,
    fuelLPer100Km: null,
    fuelPricePerLiter: null,
    emissionsGPerKm: 150,
    publicTransportType: 'bus' as const,
    dailyParking: 5,
    dailyToll: 2,
    dailyTicket: 0,
    dailyOtherCommute: 0,
    dailyHomeExtra: 0,
    currency: 'USD' as const,
  },
  outputs: {
    avoidedCommuteDays: 40,
    savedHours: 40,
    avoidedDistanceKm: 1200,
    estimatedCO2AvoidedKg: 180,
    netFinancialSavings: 280,
  },
  prose:
    'Over 56 days at 5 commute days/week (60 min round trip, 15 km one way, $5 parking + $2 toll), the model estimates 40 avoided days, 40 hours saved, 1,200 km and 180 kg CO₂ avoided, and $280 net savings.',
} as const;
