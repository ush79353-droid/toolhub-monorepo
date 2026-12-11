/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '34.6 decimeters to meters',
  inputs: {
    source: 'decimeters' as const,
    decimeters: 34.6,
    meters: null,
  },
  outputs: {
    source: 'decimeters' as const,
    decimeters: 34.6,
    meters: 3.46,
    otherUnits: {
      mm: 3460,
      cm: 346,
      km: 0.00346,
      in: 136.2204724409449,
      ft: 11.351706036745407,
      yd: 3.783902012248469,
    },
  },
  prose:
    '34.6 decimeters equals 3.46 meters (1 meter = 10 decimeters).',
} as const;
