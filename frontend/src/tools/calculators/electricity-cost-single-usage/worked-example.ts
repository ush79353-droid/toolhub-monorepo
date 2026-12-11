/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '100 W for 1 hour at PKR 50/kWh',
  inputs: {
    power: '100',
    duration: '1',
    durationUnit: 'h' as const,
    rate: '50',
  },
  outputs: {
    powerWatts: 100,
    durationHours: 1,
    energyKWh: 0.1,
    ratePerKWh: 50,
    totalCost: 5,
  },
  prose:
    'A 100 W device used for 1 hour at PKR 50/kWh consumes 0.1 kWh and costs PKR 5.',
} as const;
