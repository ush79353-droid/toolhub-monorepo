/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'f/2.8 ISO 100 at EV₁₀₀ 10',
  inputs: {
    mode: 'shutter' as const,
    sceneEv100: 10,
    compensationEv: 0,
    aperture: 2.8,
    iso: 100,
    lightingLabel: 'Custom EV',
    lightingNote: '',
  },
  outputs: {
    shutterSeconds: 0.00765625,
    shutterMs: 7.65625,
    shutterLabel: '0.007656 s',
    nearestStandardSeconds: 0.008,
    nearestStandardLabel: '1/125 s',
    effectiveEv100: 10,
    cameraEv100: 10,
  },
  prose:
    'At f/2.8, ISO 100, and EV₁₀₀ 10, the calculated shutter is 0.00765625 s (about 0.007656 s), nearest standard 1/125 s.',
} as const;
