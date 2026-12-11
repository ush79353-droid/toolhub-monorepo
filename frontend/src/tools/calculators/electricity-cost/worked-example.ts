/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '100 W for 10 hours at PKR 50/kWh',
  inputs: {
    mode: 'cost' as const,
    power: '100',
    powerUnit: 'W' as const,
    usageTime: '10',
    timeUnit: 'h' as const,
    rate: '50',
    currency: 'PKR' as const,
    tariffType: 'flat' as const,
    showTariffAdvanced: false,
    showCharges: false,
  },
  outputs: {
    powerWatts: 100,
    usageHours: 10,
    energyKWh: 1,
    ratePerKWh: 50,
    energyCost: 50,
    totalBill: 50,
  },
  prose:
    'A 100 W load used for 10 hours at PKR 50/kWh consumes 1 kWh and costs PKR 50.',
} as const;
