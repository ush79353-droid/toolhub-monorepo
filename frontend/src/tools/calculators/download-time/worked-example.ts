/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1 GB download at 100 Mbps',
  inputs: {
    fileSize: 1,
    fileSizeUnit: 'GB' as const,
    speed: 100,
    speedUnit: 'Mbit/s' as const,
  },
  outputs: {
    timeSeconds: 80,
    displayTime: '1 minute 20 seconds',
  },
  prose:
    'A 1 GB file at 100 Mbit/s takes 80 seconds (1 minute 20 seconds) to download.',
} as const;
