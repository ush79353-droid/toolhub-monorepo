/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'LED vs incandescent over 5 years',
  inputs: {
    ledPrice: '500',
    ledWatts: '10',
    ledLifetimeHours: '25000',
    regularPrice: '100',
    regularWatts: '60',
    regularLifetimeHours: '1000',
    electricityRate: '30',
    hoursPerDay: '6',
    numberOfBulbs: '1',
    periodValue: '5',
    periodUnit: 'years' as const,
  },
  outputs: {
    energySavedKwh: 547.5,
    moneySaved: 17025,
    ledTotalCost: 3785,
    regularTotalCost: 20810,
    energySavingsPercent: 83.33,
    simpleBreakEvenHours: 266.6667,
  },
  prose:
    'A 10 W LED at 500 vs a 60 W bulb at 100, used 6 hours/day for 5 years at rate 30, saves 547.5 kWh and 17025 in total cost (LED TCO 3785 vs regular 20810).',
} as const;
