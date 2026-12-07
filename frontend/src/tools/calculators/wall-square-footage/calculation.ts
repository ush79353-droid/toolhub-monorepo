/**
 * Wall square footage (Omni).
 * perimeter × ceiling height − doorArea×nDoors − windowArea×nWindows
 * rectangle: P=2(L1+L2); square: P=4L; other: P=total length
 */

import type { WallShape, WallSquareFootageResult } from './types';

export const SOURCE_NOTE =
  'Omni wall square footage: perimeter×height minus door/window areas (defaults 1.95 / 1.11 m²).';

export const DISCLAIMER =
  'Educational wall-area estimate for paint/wallpaper planning.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateWallSquareFootage(input: {
  shape: WallShape;
  wall1M?: number;
  wall2M?: number;
  totalLengthM?: number;
  ceilingHeightM: number;
  doorCount: number;
  windowCount: number;
  doorAreaM2: number;
  windowAreaM2: number;
}): WallSquareFootageResult {
  if (!(input.ceilingHeightM > 0)) throw new Error('Ceiling height must be positive');
  if (input.doorCount < 0 || input.windowCount < 0) {
    throw new Error('Opening counts must be non-negative');
  }

  let perimeterM: number;
  switch (input.shape) {
    case 'rectangle': {
      const a = input.wall1M!;
      const b = input.wall2M!;
      if (!(a > 0) || !(b > 0)) throw new Error('Wall lengths must be positive');
      perimeterM = 2 * (a + b);
      break;
    }
    case 'square': {
      const a = input.wall1M!;
      if (!(a > 0)) throw new Error('Wall length must be positive');
      perimeterM = 4 * a;
      break;
    }
    case 'other': {
      const L = input.totalLengthM!;
      if (!(L > 0)) throw new Error('Total wall length must be positive');
      perimeterM = L;
      break;
    }
    default:
      throw new Error('Unsupported shape');
  }

  const grossAreaM2 = perimeterM * input.ceilingHeightM;
  const openingsAreaM2 =
    input.doorCount * input.doorAreaM2 +
    input.windowCount * input.windowAreaM2;
  const wallFootageM2 = Math.max(0, grossAreaM2 - openingsAreaM2);

  return {
    perimeterM: round(perimeterM, 4),
    grossAreaM2: round(grossAreaM2, 4),
    openingsAreaM2: round(openingsAreaM2, 4),
    wallFootageM2: round(wallFootageM2, 4),
    interpretation: `Wall footage ${round(wallFootageM2, 2)} m².`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
