/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '12 V × 100 Ah stored energy',
  inputs: {
    voltageV: 12,
    capacityAh: 100,
  },
  outputs: {
    storedEnergyWh: 1200,
  },
  prose:
    'A 12 V battery rated 100 Ah stores 1200 Wh of energy.',
} as const;
