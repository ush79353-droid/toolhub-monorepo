/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '30 s clip at 24 fps over 30 min recording',
  inputs: {
    clipSeconds: 30,
    recordingSeconds: 1800,
    fps: 24,
    imageBytes: 5242880,
  },
  outputs: {
    clipSeconds: 30,
    recordingSeconds: 1800,
    fps: 24,
    imageBytes: 5242880,
    photoCount: 720,
    captureIntervalSeconds: 2.5,
    memoryBytes: 3774873600,
    memoryMb: 3600,
    memoryGb: 3.515625,
    summaryText: '720 photos · 2.5 s interval · 3.52 GB (3600 MB)',
  },
  prose:
    'A 30-second clip at 24 fps over a 30-minute recording with 5 MB images needs 720 photos at a 2.5 s capture interval (~3.52 GB).',
} as const;
