/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '50 banquet guests with bar, buffet, and waiter station',
  inputs: {
    guests: 50,
    seating: 'banquet' as const,
    areaPerGuestSqFt: 12,
    bars: 1,
    areaPerBarSqFt: 100,
    buffets: 1,
    areaPerBuffetSqFt: 100,
    waiterStations: 1,
    areaPerWaiterSqFt: 20,
    danceFloorSqFt: 0,
    stageSqFt: 0,
    djBoothSqFt: 0,
    photoBoothSqFt: 0,
    entranceSqFt: 0,
    equipmentSqFt: 0,
    customAreaSqFt: 0,
    contingencyPercent: 0,
    displayUnit: 'sqft' as const,
  },
  outputs: {
    guestAreaSqFt: 600,
    serviceAreaSqFt: 220,
    totalRequiredSqFt: 820,
    totalRequiredSqM: 76.18,
    recommendedLabel: '30 × 30 ft',
    recommendedAreaSqFt: 900,
    unusedSqFt: 80,
  },
  prose:
    'For 50 banquet guests at 12 sq ft each plus a bar, buffet, and waiter station (820 sq ft total), a 30 × 30 ft tent (900 sq ft) is the recommended example size.',
} as const;
