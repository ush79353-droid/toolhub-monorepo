/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Voltage from energy and charge',
  inputs: {
    energyJ: 1000,
    chargeC: 10,
  },
  outputs: {
    voltageV: 100,
  },
  prose:
    'With 1000 joules of energy and 10 coulombs of charge, voltage is 100 volts (V = E / Q).',
} as const;
