/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Single-machine render time for 100 frames',
  inputs: {
    timePerFrameMinutes: 10,
    frames: 100,
    machines: 1,
  },
  outputs: {
    timePerFrameSeconds: 600,
    totalRenderSeconds: 60000,
    totalRenderMinutes: 1000,
    humanDuration: '16 hours, 40 minutes',
  },
  prose:
    'Rendering 100 frames at 10 minutes each on 1 machine takes 60,000 seconds (1,000 minutes / 16 hours, 40 minutes).',
} as const;
