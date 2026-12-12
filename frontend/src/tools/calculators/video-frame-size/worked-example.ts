/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1080p24 uncompressed, 1 minute',
  inputs: {
    width: '1920',
    height: '1080',
    hours: '0',
    minutes: '1',
    seconds: '0',
    colorDepth: '24' as const,
    fpsPreset: '24' as const,
    frameSizeUnit: 'MB' as const,
    totalSizeUnit: 'GB' as const,
  },
  outputs: {
    frameBytes: 6220800,
    totalBytes: 8957952000,
    frameDisplay: '6.2208 MB',
    totalDisplay: '8.9580 GB',
  },
  prose:
    'A 1920×1080 frame at 24-bit depth is 6,220,800 bytes (6.2208 MB); one minute at 24 fps totals about 8.9580 GB uncompressed.',
} as const;