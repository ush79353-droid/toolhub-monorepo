/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '100 mL to US fluid ounces',
  inputs: {
    milliliters: 100,
    units: {
      milliliters: 'mL' as const,
      ounces: 'usFlOz' as const,
      other: 'm3' as const,
    },
  },
  outputs: {
    milliliters: 100,
    values: {
      milliliters: 100,
      ounces: 3.3814022701843,
      other: 0.0001,
    },
    usFluidOunces: 3.3814022701843,
    ukFluidOunces: 3.5195079727854046,
  },
  prose:
    '100 mL equals 3.3814022701843 US fl oz (and 3.5195079727854046 UK fl oz).',
} as const;
