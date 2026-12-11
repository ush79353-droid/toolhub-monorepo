/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'R–R 20 mm at 25 mm/s',
  inputs: {
    distanceMm: 20,
    paperSpeed: 25 as const,
  },
  outputs: {
    distanceMm: 20,
    durationSec: 0.8,
    bpm: 75,
    formattedBpm: '75',
    formattedDurationSec: '0.8',
  },
  prose:
    'An R–R interval of 20 mm at 25 mm/s lasts 0.8 seconds, so the heart rate is 75 BPM.',
} as const;
