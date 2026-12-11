/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'NEC box fill with #12 conductors',
  inputs: {
    conductorCount: 8,
    largestConductorAwg: '12' as const,
    internalClamps: true,
    supportFittings: false,
    deviceCount: 2,
    groundingCount: 5,
    largestGroundAwg: '12' as const,
  },
  outputs: {
    allowanceConductors: 8,
    allowanceClamps: 1,
    allowanceSupports: 0,
    allowanceDevices: 4,
    allowanceGrounds: 1.25,
    totalAllowance: 14.25,
    volumeMm3: 525825,
    volumeIn3: 32.0625,
  },
  prose:
    'Eight #12 conductors, internal clamps, 2 devices, and 5 #12 grounds require 14.25 volume allowances and 32.0625 in³ (525825 mm³) of free space.',
} as const;
