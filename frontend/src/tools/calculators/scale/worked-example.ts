/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '5 cm on a map for 10 m real length',
  inputs: {
    dimension: 'length' as const,
    mode: 'scale-factor' as const,
    scaledValue: 5,
    realValue: 10,
    scaledUnit: 'cm' as const,
    realUnit: 'm' as const,
    scaleFactor: null,
  },
  outputs: {
    dimension: 'length' as const,
    mode: 'scale-factor' as const,
    scaleFactor: 0.005,
    scaleRatio: '1:200',
    scaleKind: 'reduction' as const,
    exponent: 1,
    measurementMultiplier: 0.005,
    scaledValue: 5,
    realValue: 10,
    scaledUnit: 'cm' as const,
    realUnit: 'm' as const,
    calculatedDisplay: 0.005,
    calculatedUnit: 'cm' as const,
  },
  prose:
    'A scaled length of 5 cm representing 10 m gives a linear scale factor of 0.005 (1:200), a reduction scale.',
} as const;
