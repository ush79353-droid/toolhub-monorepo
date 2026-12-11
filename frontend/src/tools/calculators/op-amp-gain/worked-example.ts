/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Inverting op-amp with 1 kΩ / 10 kΩ',
  inputs: {
    type: 'inverting' as const,
    rinOhm: 1000,
    rfOhm: 10000,
  },
  outputs: {
    gain: -10,
    primaryValue: '-10',
    formula: 'Av = −Rf / Rin',
    substitution: 'Av = −10 kΩ / 1 kΩ',
  },
  prose:
    'An inverting op-amp with Rin 1 kΩ and Rf 10 kΩ has closed-loop gain Av = −10 (Av = −Rf / Rin).',
} as const;
