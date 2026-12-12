/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '40 MB file at 2 MB/s upload speed',
  inputs: {
    fileSize: 40,
    fileSizeUnit: 'MB' as const,
    uploadSpeed: 2,
    uploadSpeedUnit: 'MB/s' as const,
  },
  outputs: {
    timeSeconds: 20,
    displayTime: '20 seconds',
    displaySeconds: '20',
    summaryText: '40 MB at 2 MB/s → 20 seconds',
  },
  prose:
    'A 40 MB file uploading at 2 MB/s completes in 20 seconds.',
} as const;