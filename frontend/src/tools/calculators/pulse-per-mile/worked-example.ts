/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Axle 3.42 · 20 teeth · 26 in tire',
  inputs: {
    axleRatio: 3.42,
    reluctorTeeth: 20,
    tireDiameterInches: 26,
  },
  outputs: {
    wheelRotationsPerMile: 775.6967072540375,
    pulsesPerMile: 53057.65477617617,
    wrmDisplay: '775.7 rev/mi',
    ppmDisplay: '53,058 pulses/mi',
  },
  prose:
    'With a 3.42 axle ratio, 20 reluctor teeth, and a 26 in tire diameter, wheel rotations are 775.7 rev/mi and pulses per mile are 53,058.',
} as const;
