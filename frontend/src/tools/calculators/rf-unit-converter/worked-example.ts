/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1 Vrms into 50 Ω',
  inputs: {
    impedance: '50',
    impedanceUnit: 'ohm',
    voltage: '1',
    voltageUnit: 'V_rms',
  },
  outputs: {
    zOhm: 50,
    vRms: 1,
    powerW: 0.02,
    currentA: 0.02,
    dbm: 13.010299956639813,
    dbw: -16.989700043360187,
  },
  prose:
    'At 1 Vrms into 50 Ω, power is 0.02 W (13.010299956639813 dBm) and current is 0.02 A.',
} as const;
