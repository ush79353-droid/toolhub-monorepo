/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '3×2.4 m wall with 40×20×20 cm blocks',
  inputs: {
    wallWidthM: 3,
    wallHeightM: 2.4,
    webCount: 2,
    blockWidthCm: 40,
    blockHeightCm: 20,
    blockThicknessCm: 20,
    endWebCm: 3.175,
    shellCm: 3.175,
    wastePct: 5,
  },
  outputs: {
    coreVolumeCm3: 9186.45,
    coreVolumeM3: 0.00918645,
    blocksNeeded: 90,
    fillVolumeM3: 0.826781,
    finalVolumeM3: 0.86812,
    interpretation: '90 blocks · fill 0.8268 m³ · final 0.8681 m³.',
  },
  prose:
    'A 3×2.4 m wall of 40×20×20 cm blocks (2 webs) needs 90 blocks and about 0.8268 m³ of core fill, or 0.8681 m³ after 5% waste.',
} as const;
