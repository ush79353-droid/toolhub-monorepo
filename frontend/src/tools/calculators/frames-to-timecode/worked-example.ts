/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1000 frames at 24 fps NDF',
  inputs: {
    frames: 1000,
    rateId: '24',
    tcMode: 'ndf' as const,
  },
  outputs: {
    fps: 24,
    fpsLabel: '24 fps',
    nominal: 24,
    tcMode: 'ndf',
    durationSeconds: 41.6666666666667,
    tcHours: 0,
    tcMinutes: 0,
    tcSeconds: 41,
    tcFrames: 16,
    timecode: '00:00:41:16',
  },
  prose:
    'At 24 fps non-drop-frame, 1000 frames are 00:00:41:16 (about 41.666667 seconds).',
} as const;
