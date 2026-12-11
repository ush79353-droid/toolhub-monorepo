/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1000 W appliance running 24 hours/day',
  inputs: {
    applianceLabel: 'Custom',
    power: 1000,
    powerUnit: 'W' as const,
    usagePercent: 100,
    usageAmount: 24,
    usagePeriod: 'hours-per-day' as const,
    pricePerKwh: 0.15,
    currency: 'USD' as const,
  },
  outputs: {
    ratedPowerW: 1000,
    effectivePowerW: 1000,
    hoursPerDay: 24,
    dailyKwh: 24,
    weeklyKwh: 168,
    monthlyKwh: 720,
    annualKwh: 8760,
    dailyCost: 3.5999999999999996,
    weeklyCost: 25.2,
    monthlyCost: 108,
    annualCost: 1314,
  },
  prose:
    'A 1000 W appliance at 100% usage for 24 hours/day at $0.15/kWh uses 24 kWh/day (720 kWh/month) and costs $3.5999999999999996/day ($108/month, $1314/year).',
} as const;
