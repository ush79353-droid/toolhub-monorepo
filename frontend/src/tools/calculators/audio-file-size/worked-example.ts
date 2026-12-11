/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'CD-quality stereo PCM for 60 seconds',
  inputs: {
    bitDepthOption: 16 as const,
    sampleRateHz: 44100,
    durationSeconds: 60,
    channels: 2,
    unitSystem: 'decimal' as const,
  },
  outputs: {
    bitDepthBits: 16,
    sampleRateHz: 44100,
    durationSeconds: 60,
    channels: 2,
    bitRateBps: 1411200,
    totalBits: 84672000,
    totalBytes: 10584000,
    bitRateLabel: '1411.2 kbps',
    fileSizeLabel: '10.584 MB',
    unitSystemLabel: 'Decimal (SI: 1 KB = 1,000 B)',
  },
  prose:
    '16-bit stereo PCM at 44100 Hz for 60 seconds is 1411.2 kbps and 10.584 MB uncompressed.',
} as const;
