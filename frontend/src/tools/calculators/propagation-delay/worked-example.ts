/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '100 m in vacuum (VF = 1)',
  inputs: {
    distance: '100',
    distanceUnit: 'm' as const,
    material: 'vacuum' as const,
    velocityFactor: '1',
    speedDisplayUnit: 'mps' as const,
    delayDisplayUnit: 'auto' as const,
  },
  outputs: {
    distanceM: 100,
    velocityFactor: 1,
    speedMps: 299792458,
    delayS: 3.3356409519815204e-7,
  },
  prose:
    'Over 100 m in vacuum (VF = 1), the one-way propagation delay is 3.3356409519815204e-7 s (about 333.564 ns) at c = 299,792,458 m/s.',
} as const;
