/**
 * Concrete hollow-block core fill (Omni Concrete Block Fill Calculator).
 * core = (w − n·w_e) · (t − 2·s) · h   [cm³]
 * blocks = ceil(wallArea / (w·h))
 * fill = core × blocks; final = fill × (1 + waste%/100)
 * Default 40×20×20 cm, n=2, w_e=s=3.175 → core ≈ 9186 cm³
 * Sample: 3.0×2.4 m wall → 90 blocks
 */

import type { ConcreteBlockFillResult, WebCount } from './types';

export const SOURCE_NOTE =
  'Omni block fill: V_core=(w−n·wₑ)(t−2s)h; fill=V_core×ceil(wall/(w·h)); +waste%.';

export const DISCLAIMER =
  'Educational CHB fill estimate. Verify web/shell sizes on your block.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateConcreteBlockFill(input: {
  wallWidthM: number;
  wallHeightM: number;
  webCount: WebCount;
  blockWidthCm: number;
  blockHeightCm: number;
  blockThicknessCm: number;
  endWebCm: number;
  shellCm: number;
  wastePct: number;
}): ConcreteBlockFillResult {
  const {
    wallWidthM: Ww,
    wallHeightM: Wh,
    webCount: n,
    blockWidthCm: w,
    blockHeightCm: h,
    blockThicknessCm: t,
    endWebCm: we,
    shellCm: s,
    wastePct,
  } = input;

  if (!(Ww > 0) || !(Wh > 0)) throw new Error('Wall size must be positive.');
  if (!(w > 0) || !(h > 0) || !(t > 0)) {
    throw new Error('Block dimensions must be positive.');
  }
  if (!(we > 0) || !(s > 0)) {
    throw new Error('Web and shell thicknesses must be positive.');
  }
  if (wastePct < 0) throw new Error('Waste percent must be non-negative.');

  const coreLen = w - n * we;
  const coreThk = t - 2 * s;
  if (!(coreLen > 0) || !(coreThk > 0)) {
    throw new Error('Web/shell thicknesses leave no core volume.');
  }

  const coreVolumeCm3 = coreLen * coreThk * h;
  const coreVolumeM3 = coreVolumeCm3 / 1e6;
  const blockFaceM2 = (w / 100) * (h / 100);
  const wallAreaM2 = Ww * Wh;
  const blocksNeeded = Math.ceil(wallAreaM2 / blockFaceM2 - 1e-12);
  const fillVolumeM3 = coreVolumeM3 * blocksNeeded;
  const finalVolumeM3 = fillVolumeM3 * (1 + wastePct / 100);

  return {
    coreVolumeCm3: round(coreVolumeCm3, 3),
    coreVolumeM3: round(coreVolumeM3, 8),
    blocksNeeded,
    fillVolumeM3: round(fillVolumeM3, 6),
    finalVolumeM3: round(finalVolumeM3, 6),
    interpretation: `${blocksNeeded} blocks · fill ${round(fillVolumeM3, 4)} m³ · final ${round(finalVolumeM3, 4)} m³.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
