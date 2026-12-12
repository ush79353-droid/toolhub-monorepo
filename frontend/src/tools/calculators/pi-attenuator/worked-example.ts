/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Equal 20 dB π-pad on 50 Ω',
  inputs: {
    z0: 50,
    attenuationDb: 20,
  },
  outputs: {
    r1: 61.111111111111114,
    r2: 247.5,
    r3: 61.111111111111114,
    k: 10,
  },
  prose:
    'An equal-impedance 20 dB π attenuator on 50 Ω uses R1 = R3 = 61.111111111111114 Ω and R2 = 247.5 Ω (K = 10).',
} as const;
