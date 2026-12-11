/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 1 cycle per second to all units',
  inputs: {
    cps: 1,
  },
  outputs: {
    cps: 1,
    cpm: 60,
    rpm: 60,
    hz: 1,
    khz: 0.001,
    mhz: 0.000001,
    ghz: 1e-9,
    degPerSec: 360,
    radPerSec: 6.283185307179586,
  },
  prose:
    '1 cycle per second equals 60 RPM, 1 Hz, 360 degrees per second, and about 6.283185 rad/s.',
} as const;
