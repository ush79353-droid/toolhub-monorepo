/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '600 MB at 15 Mbit/s',
  inputs: {
    fileSize: 600,
    fileSizeUnit: 'MB' as const,
    speed: 15,
    speedUnit: 'Mbit/s' as const,
  },
  outputs: {
    timeSeconds: 320,
    displayTime: '5 minutes 20 seconds',
  },
  prose:
    'Transferring 600 MB at 15 Mbit/s takes 320 seconds (5 minutes 20 seconds).',
} as const;
