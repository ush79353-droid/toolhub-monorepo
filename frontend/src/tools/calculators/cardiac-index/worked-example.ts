/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Cardiac index from known cardiac output',
  inputs: {
    cardiacOutputText: '5',
    heightText: '180',
    weightText: '80',
    heightUnit: 'cm' as const,
    weightUnit: 'kg' as const,
    knowsCardiacOutput: 'yes' as const,
  },
  outputs: {
    cardiacIndexLPerMinPerM2: 2.5,
    cardiacOutputLPerMin: 5,
    bsaM2: 2,
  },
  prose:
    'With cardiac output 5 L/min, height 180 cm, and weight 80 kg (Mosteller BSA 2 m²), cardiac index is 2.5 L/min/m².',
} as const;
