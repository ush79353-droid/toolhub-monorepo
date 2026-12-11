/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Omni imperial torque example',
  inputs: {
    k: 0.2,
    forceN: 25000,
    diameterM: 0.0625,
    lubePercent: 40,
  },
  outputs: {
    torque: 187.5,
  },
  prose:
    'With K=0.2, clamping force 25000, diameter 1/16, and 40% lubrication, torque is 187.5.',
} as const;
