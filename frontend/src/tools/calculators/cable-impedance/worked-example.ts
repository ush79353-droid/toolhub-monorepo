/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Coaxial cable impedance example',
  inputs: {
    outerInnerDiameter: 5,
    innerDiameter: 1,
    relativePermittivity: 2.25,
  },
  outputs: {
    impedanceOhm: 64.3775164974,
  },
  prose:
    'A coax with outer/inner diameter ratio 5/1 and εr 2.25 has characteristic impedance 64.3775164974 Ω.',
} as const;
