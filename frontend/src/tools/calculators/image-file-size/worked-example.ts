/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '640×480 at 24-bit uncompressed',
  inputs: {
    widthPx: 640,
    heightPx: 480,
    bitsPerPixel: 24,
    colorMode: 'preset-bpp' as const,
    sizeUnit: 'KiB' as const,
    resolution: 72,
    resolutionUnit: 'ppi' as const,
  },
  outputs: {
    totalPixels: 307200,
    totalBits: 7372800,
    totalBytes: 921600,
    kib: 900,
    mib: 0.87890625,
    primaryValue: 900,
    primaryLabel: '900 KiB',
    colorModeLabel: '24 bits per pixel',
    explanation:
      '640×480 px · 24 bits per pixel → 307200 pixels · 900 KiB uncompressed',
  },
  prose:
    'A 640×480 image at 24 bits per pixel is 307,200 pixels and about 900 KiB uncompressed (921,600 bytes).',
} as const;
