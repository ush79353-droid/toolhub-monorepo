/**
 * Crushed stone quantity/weight (Omni Crushed Stone Calculator).
 * Rectangular area = L×W; circular area = π(d/2)²
 * Volume = area × depth_m × (1 + waste/100)
 * Omni bulk density ≈ 1.5 US short tons / yd³ → ≈ 1.77914 t/m³
 * Source: https://www.omnicalculator.com/construction/crushed-stone
 */

import type { CrushedStoneResult, SurfaceShape } from './types';

export const SOURCE_NOTE =
  'Omni crushed stone: V=area×depth×(1+waste); weight from 1.5 ton/yd³ bulk density.';

export const DISCLAIMER =
  'Educational aggregate estimate. Verify supplier bulk density.';

/** Omni 1.5 short ton/yd³ expressed as metric tonnes per m³. */
export const BULK_DENSITY_T_PER_M3 =
  (1.5 * 0.90718474) / 0.764554857984;

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateCrushedStone(input: {
  shape: SurfaceShape;
  lengthM?: number;
  widthM?: number;
  diameterM?: number;
  depthM: number;
  wastePct: number;
}): CrushedStoneResult {
  if (!(input.depthM > 0)) throw new Error('Depth must be positive.');
  if (input.wastePct < 0) throw new Error('Waste must be non-negative.');

  let areaM2: number;
  if (input.shape === 'rectangular') {
    if (!(input.lengthM! > 0) || !(input.widthM! > 0)) {
      throw new Error('Length and width must be positive.');
    }
    areaM2 = input.lengthM! * input.widthM!;
  } else {
    if (!(input.diameterM! > 0)) {
      throw new Error('Diameter must be positive.');
    }
    const r = input.diameterM! / 2;
    areaM2 = Math.PI * r * r;
  }

  const volumeM3 = areaM2 * input.depthM * (1 + input.wastePct / 100);
  const weightT = volumeM3 * BULK_DENSITY_T_PER_M3;

  return {
    volumeM3: round(volumeM3, 6),
    weightT: round(weightT, 4),
    interpretation: `${round(volumeM3, 3)} m³ · ${round(weightT, 2)} t @${input.wastePct}% waste.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
