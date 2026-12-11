/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Default exposure at f/4, 1/125 s, ISO 100',
  inputs: {
    aperture: 4,
    focalLengthMm: 50,
    shutterSeconds: 0.008,
    iso: 100,
    ndOpticalDensity: 0,
    compensationEv: 0,
  },
  outputs: {
    ev100: 10.9657842847,
    evIso: 10.9657842847,
    apertureStops: -0.97085365434,
    shutterStops: 0,
    isoStops: 0,
    ndStops: 0,
    deltaEv: 0.97085365434,
    finalAdjustmentEv: 0.97085365434,
    exposureBias: 'overexposed' as const,
    summaryText:
      'f/4 · 1/125 s · ISO 100 · EV100 10.966 · EV 10.966 · Δ +0.971 EV',
  },
  prose:
    'At f/4, 0.008 s (1/125 s), and ISO 100, EV₁₀₀ is 10.9657842847 and the net adjustment vs the f/5.6 reference is +0.97085365434 EV (overexposed).',
} as const;
