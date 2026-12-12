/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'RMS power to peak for a sinusoid',
  inputs: {
    rms: 100,
  },
  outputs: {
    peak: 141.4213562373095,
  },
  prose:
    'For a sinusoidal power waveform, 100 W RMS corresponds to a peak of 141.4213562373095 W (×√2).',
} as const;
