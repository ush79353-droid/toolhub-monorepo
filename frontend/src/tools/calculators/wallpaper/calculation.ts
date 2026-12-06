/**
 * Wallpaper roll estimator (Omni Construction Wallpaper).
 *
 * Rectangular gross wall area A = 2 × (L + W) × H.
 * Net = max(0, gross − doors − windows).
 * Adjusted height h′ = ceil(H / p) × p for pattern repeat p.
 * Adjusted room area = net × (h′ / H).
 * Rolls = ceil(adjustedArea / (rollLength × rollWidth)); cost = rolls × cost/roll.
 *
 * Refs: Omni Wallpaper Calculator FAQ (28 m² / 6×1.5 m → 4 rolls).
 */

import type { WallpaperResult } from './types';

export const SOURCE_NOTE =
  'Omni-style: A=2(L+W)H; adjust height by pattern repeat; ceil rolls.';

export const DISCLAIMER =
  'Educational wallpaper estimate. Add ~10% for fittings/trimming; complex rooms need a decorator.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateWallpaper(input: {
  projectType: 'rectangular' | 'custom-area';
  lengthM: number | null;
  widthM: number | null;
  heightM: number;
  roomSurfaceAreaM2: number | null;
  doorCount: number;
  doorHeightCm: number;
  doorWidthCm: number;
  doorsAreaOverrideM2: number | null;
  windowCount: number;
  windowHeightCm: number;
  windowWidthCm: number;
  windowsAreaOverrideM2: number | null;
  rollLengthM: number;
  rollWidthM: number;
  patternRepeatM: number;
  costPerRoll: number | null;
}): WallpaperResult {
  if (!(input.heightM > 0)) {
    throw new Error('Room height must be positive');
  }
  if (!(input.patternRepeatM > 0)) {
    throw new Error('Pattern repeat must be positive');
  }
  if (!(input.rollLengthM > 0) || !(input.rollWidthM > 0)) {
    throw new Error('Roll dimensions must be positive');
  }
  if (
    input.doorCount < 0 ||
    input.windowCount < 0 ||
    !Number.isInteger(input.doorCount) ||
    !Number.isInteger(input.windowCount)
  ) {
    throw new Error('Door and window counts must be non-negative integers');
  }

  let grossAreaM2: number;
  if (input.projectType === 'custom-area') {
    if (
      input.roomSurfaceAreaM2 === null ||
      !(input.roomSurfaceAreaM2 >= 0)
    ) {
      throw new Error('Room surface area must be non-negative');
    }
    grossAreaM2 = input.roomSurfaceAreaM2;
  } else {
    if (
      input.lengthM === null ||
      input.widthM === null ||
      !(input.lengthM > 0) ||
      !(input.widthM > 0)
    ) {
      throw new Error('Room length and width must be positive');
    }
    grossAreaM2 = 2 * (input.lengthM + input.widthM) * input.heightM;
  }

  const doorsAreaM2 =
    input.doorsAreaOverrideM2 !== null
      ? input.doorsAreaOverrideM2
      : (input.doorHeightCm / 100) *
        (input.doorWidthCm / 100) *
        input.doorCount;
  const windowsAreaM2 =
    input.windowsAreaOverrideM2 !== null
      ? input.windowsAreaOverrideM2
      : (input.windowHeightCm / 100) *
        (input.windowWidthCm / 100) *
        input.windowCount;

  if (doorsAreaM2 < 0 || windowsAreaM2 < 0) {
    throw new Error('Opening areas must be non-negative');
  }

  const netAreaM2 = Math.max(0, grossAreaM2 - doorsAreaM2 - windowsAreaM2);
  const adjustedHeightM =
    Math.ceil(input.heightM / input.patternRepeatM) * input.patternRepeatM;
  const adjustedRoomAreaM2 =
    netAreaM2 * (adjustedHeightM / input.heightM);
  const rollArea = input.rollLengthM * input.rollWidthM;
  const rolls =
    adjustedRoomAreaM2 <= 0 ? 0 : Math.ceil(adjustedRoomAreaM2 / rollArea);
  const totalCost =
    input.costPerRoll === null ? null : rolls * input.costPerRoll;

  return {
    grossAreaM2: round(grossAreaM2, 4),
    doorsAreaM2: round(doorsAreaM2, 4),
    windowsAreaM2: round(windowsAreaM2, 4),
    netAreaM2: round(netAreaM2, 4),
    adjustedHeightM: round(adjustedHeightM, 4),
    adjustedRoomAreaM2: round(adjustedRoomAreaM2, 4),
    rolls,
    totalCost: totalCost === null ? null : round(totalCost, 2),
    interpretation: `${rolls} roll${rolls === 1 ? '' : 's'} for ${round(adjustedRoomAreaM2, 2)} m² adjusted wall area.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
