/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Known volumes 450 cc / 50 cc',
  inputs: {
    mode: 'knownVolumes' as const,
    displacementVolume: '450',
    compressedVolume: '50',
  },
  outputs: {
    sweptVolumePerCylinderCc: 450,
    clearanceVolumeCc: 50,
    volumeAtBDCCc: 500,
    staticCompressionRatio: 10,
    formattedPrimary: '10.00 : 1',
  },
  prose:
    'With a displacement volume of 450 cc and a compressed volume of 50 cc, the static compression ratio is 10.00 : 1.',
} as const;
