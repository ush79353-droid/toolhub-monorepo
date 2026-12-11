/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '100 ft³ natural gas at 1038 BTU/ft³',
  inputs: {
    volume: 100,
    volumeUnit: 'ft3' as const,
    energyUnit: 'btu_it' as const,
    heatingValue: 1038,
  },
  outputs: {
    energy: 103800,
  },
  prose:
    '100 cubic feet of natural gas at a heating value of 1038 BTU/ft³ contains 103800 BTU of energy.',
} as const;
