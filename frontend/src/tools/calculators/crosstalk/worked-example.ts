/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Microstrip NEXT for 3.3 V, 5 cm couple',
  inputs: {
    conductorType: 'microstrip' as const,
    riseTimeNs: 1,
    sourceVoltageV: 3.3,
    parallelLengthCm: 5,
    substrateHeightUm: 100,
    traceSpacingUm: 150,
    dielectricEr: 4.2,
  },
  outputs: {
    couplingCoefficient: 0.165494136065,
    coupledVoltageV: 0.546130649014,
    geometryK: 0.307692307692,
    lengthFactor: 0.537855942213,
    saturated: false,
    displayK: '0.165494',
    displayVc: '0.546131 V',
  },
  prose:
    'On microstrip with 150 µm spacing, 100 µm height, εr 4.2, 1 ns rise, and a 5 cm couple at 3.3 V, estimated NEXT coupling K is 0.165494 and coupled voltage is 0.546131 V.',
} as const;
