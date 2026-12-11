/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Flow rate from volume and time',
  inputs: {
    volumeL: 20,
    timeMin: 4,
  },
  outputs: {
    volumeL: 20,
    timeMin: 4,
    flowLpm: 5,
    diameterMm: null,
    areaMm2: null,
    velocityMs: null,
    volumetricLpm: null,
    interpretation: 'Q=5 L/min',
  },
  prose:
    'A volume of 20 L flowing over 4 min gives a flow rate of 5 L/min.',
} as const;
