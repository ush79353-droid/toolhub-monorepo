/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Sample household fridge, TV, and fans',
  inputs: {
    lines: [
      {
        id: '1',
        name: 'Refrigerator',
        powerWatts: 150,
        quantity: 1,
        hoursPerDay: 24,
        daysPerMonth: 30,
        dutyCyclePercent: 40,
        standbyWatts: 0,
        useStandby: false,
      },
      {
        id: '2',
        name: 'Television',
        powerWatts: 100,
        quantity: 1,
        hoursPerDay: 5,
        daysPerMonth: 30,
        dutyCyclePercent: 100,
        standbyWatts: 0,
        useStandby: false,
      },
      {
        id: '3',
        name: 'Fans',
        powerWatts: 75,
        quantity: 2,
        hoursPerDay: 8,
        daysPerMonth: 30,
        dutyCyclePercent: 100,
        standbyWatts: 0,
        useStandby: false,
      },
    ],
    pricePerKWh: 0.12,
    billingDays: 30,
    fixedMonthlyCharges: 0,
    currency: 'USD' as const,
  },
  outputs: {
    monthlyKWh: 94.19999999999999,
    monthlyEnergyCost: 11.303999999999998,
    totalRunningWatts: 400,
    highestConsumerName: 'Refrigerator',
  },
  prose:
    'A fridge (150 W at 40% duty), TV (100 W × 5 h), and two fans (75 W × 8 h) use about 94.2 kWh/month, costing about 11.30 at 0.12 per kWh.',
} as const;
