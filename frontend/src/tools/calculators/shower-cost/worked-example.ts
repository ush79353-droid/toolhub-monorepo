/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '4-person household, 10 min at 8 L/min',
  inputs: {
    people: 4,
    durationMinutes: 10,
    showersPerPersonPerDay: 1,
    flowLpm: 8,
    waterPricePerL: 0.0025,
    wastewaterPricePerL: 0.001,
    energyPricePerKwh: 0.15,
    heaterType: 'electric' as const,
    efficiencyFraction: 0.9,
    heatPumpCOP: 3,
    inletC: 15,
    showerC: 40,
    currency: 'USD' as const,
    compareEnabled: false,
    altDurationMinutes: 0,
    altShowersPerPersonPerDay: 0,
    altFlowLpm: 0,
  },
  outputs: {
    waterPerShowerLiters: 80,
    dailyWaterLiters: 320,
    annualWaterLiters: 116877.6,
    heatingEnergyKWh: 2.5839506172839504,
    totalCostPerShower: 0.6675925925925925,
    dailyHouseholdCost: 2.67037037037037,
    annualHouseholdCost: 975.3327499999999,
  },
  prose:
    'A 4-person household with 10-minute showers at 8 L/min uses 80 L per shower (320 L/day) and costs about $0.67 per shower, or about $975.33 per year including water, wastewater, and heating.',
} as const;
