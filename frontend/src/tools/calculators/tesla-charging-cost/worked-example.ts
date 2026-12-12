/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Full charge cost for a 60 kWh battery',
  inputs: {
    batteryKWh: 60,
    pricePerKWh: 0.25,
  },
  outputs: {
    fullChargeCost: 15,
  },
  prose:
    'A full charge of a 60 kWh battery at $0.25/kWh costs $15.',
} as const;
