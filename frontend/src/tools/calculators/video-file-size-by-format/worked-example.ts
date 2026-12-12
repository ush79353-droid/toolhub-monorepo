/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'H.264 1080p iPhone profile, 1 minute at 30 fps',
  inputs: {
    formatId: 'h264-1080p-iphone' as const,
    hours: '0',
    minutes: '1',
    seconds: '0',
    fpsPreset: '30' as const,
  },
  outputs: {
    durationSeconds: 60,
    fps: 30,
    estimatedBytes: 61812000,
    mb: 61.812,
    summaryText: 'Est. 61.81 MB (58.95 MiB)',
  },
  prose:
    'One minute of H.264 1080p at 30 fps estimates about 61.81 MB (61,812,000 bytes including mux overhead).',
} as const;