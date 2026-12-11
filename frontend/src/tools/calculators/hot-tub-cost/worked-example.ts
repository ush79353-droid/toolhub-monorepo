/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Basic hot tub electricity cost',
  inputs: {
    mode: 'basic' as const,
    currency: 'USD' as const,
    power: '1000',
    powerUnit: 'W' as const,
    electricityRate: '0.12',
    usage: '2',
    usageUnit: 'h-day' as const,
  },
  outputs: {
    currency: 'USD' as const,
    mode: 'basic' as const,
    powerKW: 1,
    hoursPerDay: 2,
    dailyEnergyKWh: 2,
    dailyCost: 0.24,
    weeklyEnergyKWh: 14,
    weeklyCost: 1.68,
    monthly30EnergyKWh: 60,
    monthly30Cost: 7.199999999999999,
    yearly365EnergyKWh: 730,
    yearly365Cost: 87.6,
    explanation: 'Estimated 2 kWh/day ($0.24) at 1 kW for 2 h/day.',
  },
  prose:
    'A 1 kW hot tub used 2 hours/day at $0.12/kWh costs about $0.24 per day (2 kWh), or about $7.199999999999999 for a 30-day month (60 kWh).',
} as const;
