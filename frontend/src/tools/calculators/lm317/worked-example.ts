/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'LM317 full-equation output voltage',
  inputs: {
    mode: 'vout' as const,
    equation: 'full' as const,
    r1Ohm: 240,
    r2Ohm: 1200,
    vTarget: 0,
    vin: null,
    vref: 1.25,
    iadjA: 0.00005,
  },
  outputs: {
    vout: 7.56,
    voutIdeal: 7.5,
    iadjContributionV: 0.060000000000000005,
    primaryValue: '7.56 V',
  },
  prose:
    'With R1 = 240 Ω and R2 = 1200 Ω, the LM317 full equation gives Vout = 7.56 V (ideal 7.5 V).',
} as const;
