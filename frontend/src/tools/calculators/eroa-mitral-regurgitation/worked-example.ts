/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'PISA EROA with 1 cm radius',
  inputs: {
    radiusCm: 1,
    aliasingVelocityCmPerS: 40,
    vmaxCmPerS: 500,
    vtiCm: 100,
  },
  outputs: {
    flowMlPerS: 251.32741228718345,
    eroaCm2: 0.5026548245743669,
    regurgitantVolumeMl: 50.2654824574367,
    flowDisplay: '251.33',
    eroaDisplay: '0.503',
    rvolDisplay: '50.27',
  },
  prose:
    'With a 1 cm PISA radius, 40 cm/s aliasing velocity, 500 cm/s Vmax, and 100 cm VTI, flow is 251.33 mL/s, EROA is 0.503 cm², and regurgitant volume is 50.27 mL/beat.',
} as const;
