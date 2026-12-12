/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Daily profit from energy sales minus turbine cost',
  inputs: {
    generatedPowerKwhPerDay: 100,
    electricityPricePkrPerKwh: 20,
    turbineCostPkrPerDay: 500,
  },
  outputs: {
    generatedPowerKwhPerDay: 100,
    profitPkrPerDay: 1500,
  },
  prose:
    'At 100 kWh/day sold for 20 PKR/kWh minus 500 PKR/day turbine cost, daily profit is 1500 PKR.',
} as const;