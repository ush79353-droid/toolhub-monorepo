/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '35mm 4-perf length to runtime at 24 fps',
  inputs: {
    formatId: '35mm-4perf' as const,
    fps: 24,
    lengthFt: 1000,
    framesPerFoot: 16,
  },
  outputs: {
    frames: 16000,
    totalSeconds: 666.666666667,
    lengthM: 304.8,
    rolls1000: 1,
    rolls400: 3,
    runtimeLabel: '11 min 6.66667 s',
  },
  prose:
    'At 35mm 4-perf (16 frames/ft) and 24 fps, 1000 ft of film is 16,000 frames lasting 11 min 6.66667 s (666.666666667 s), needing 1×1000 ft or 3×400 ft rolls.',
} as const;
