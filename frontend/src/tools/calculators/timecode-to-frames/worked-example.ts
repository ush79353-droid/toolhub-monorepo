/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '00:00:35:13 at 24 fps NDF',
  inputs: {
    hours: 0,
    minutes: 0,
    seconds: 35,
    tcFrames: 13,
    rateId: '24',
    tcMode: 'ndf' as const,
  },
  outputs: {
    timecode: '00:00:35:13',
    totalFrames: 853,
    frameIndex: 853,
    fps: 24,
    fpsLabel: '24 fps',
    nominal: 24,
    tcMode: 'ndf' as const,
    elapsedSecondsNominal: 35,
    durationSecondsExact: 35.5416666666667,
    summaryText: '00:00:35:13 → 853 frames @ 24 fps',
  },
  prose:
    'Timecode 00:00:35:13 at 24 fps (NDF) equals 853 frames (exact duration ≈ 35.54166667 s).',
} as const;
