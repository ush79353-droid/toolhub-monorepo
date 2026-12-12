/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Spindle RPM and feed for a 10 mm cutter',
  inputs: {
    diameterMm: 10,
    cuttingSpeedMPerMin: 100,
    teeth: 4,
    feedPerToothMm: 0.1,
    spindleRpm: null,
    feedRateMPerMin: null,
  },
  outputs: {
    spindleRpm: 3183.0989,
    feedRateMPerMin: 1.27324,
  },
  prose:
    'A 10 mm cutter at 100 m/min cutting speed with 4 teeth and 0.1 mm feed per tooth runs at about 3183.0989 rpm with a feed rate of 1.27324 m/min.',
} as const;
