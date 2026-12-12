/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1 hour at 1.25× speed',
  inputs: {
    hours: 1,
    minutes: 0,
    seconds: 0,
    playbackSpeed: 1.25,
  },
  outputs: {
    newSeconds: 2880,
    deltaSeconds: 720,
    formattedNew: '48 minutes',
    formattedDelta: '12 minutes',
    deltaKind: 'saved' as const,
  },
  prose:
    'A 1-hour recording at 1.25× playback finishes in 48 minutes and saves 12 minutes.',
} as const;
