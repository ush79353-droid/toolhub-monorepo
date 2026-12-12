/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Ideal flow from 50 psia through a 2 cm pipe',
  inputs: {
    inletPsi: 50,
    outletPsi: 14.69594877551345,
    diameterM: 0.02,
    densityKgM3: 1000,
    dischargeCoefficient: 1,
    geometrySource: 'diameter' as const,
    pressureReference: 'absolute' as const,
  },
  outputs: {
    deltaPPa: 243412.86465841805,
    flowUsGpm: 109.86889455749447,
    velocityMs: 22.06412765818844,
    formattedFlowUsGpm: '109.86889456',
  },
  prose:
    'With 50 psia inlet, atmospheric exit, and a 2 cm diameter pipe of water (Cd = 1), ideal flow is about 109.86889456 US gpm.',
} as const;
