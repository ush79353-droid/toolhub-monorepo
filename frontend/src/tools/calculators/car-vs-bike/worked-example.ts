/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10 km rush-hour commute switched to bike for 10 years',
  inputs: {
    distanceKm: '10',
    daysPerWeek: '5',
    congestionId: 'rush',
    customCarSpeedKmh: '',
    bikeSpeedKmh: '16',
    engineId: 'petrol-2016-or-newer',
    co2GKm: '95',
    noxGKm: '0.06',
    gasPricePkrPerL: '250',
    fuelEconomyLPer100Km: '7',
    otherExpensesPkrYear: '0',
    horizonYears: '10',
  },
  outputs: {
    lifeExpectancyDays: 135.8,
    co2ReductionKg: 4956.96,
    noxReductionKg: 3.1307,
    treesEquivalent: 22.7672,
    moneySavedPkr: 913125,
    interpretation:
      'Over 10 years: ≈ 135.8 days (Omni time proxy), 4957 kg CO₂, 913125 PKR.',
  },
  prose:
    'A 10 km one-way rush commute biked 5 days/week for 10 years at 16 km/h yields about 135.8 life-expectancy days, 4956.96 kg CO₂ avoided, and 913125 PKR saved.',
} as const;
