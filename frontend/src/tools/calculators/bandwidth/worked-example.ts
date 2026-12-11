/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '100 MB download at 100 Mbps',
  inputs: {
    solveFor: 'time' as const,
    sizeBytes: 100000000,
    speedBps: 100000000,
    timeSeconds: 0,
    fileSizeUnit: 'MB' as const,
    speedUnit: 'Mbit/s' as const,
  },
  outputs: {
    fileSizeBytes: 100000000,
    speedBitsPerSec: 100000000,
    timeSeconds: 8,
    displayFileSize: '100 MB',
    displaySpeed: '100 Mbit/s',
    displayTime: '8 seconds',
  },
  prose:
    'Downloading 100 MB at 100 Mbit/s takes 8 seconds.',
} as const;
