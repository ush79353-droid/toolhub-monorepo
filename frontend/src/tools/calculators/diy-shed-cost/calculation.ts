/**
 * DIY Shed Cost (Omni Construction).
 *
 * Af = L×W
 * Aw = 2(L+W)H + (W×R×c)  c=0 flat, c=1 slanted/gable
 * S = sqrt((W+2O)² + [c×R×t×(1+2O/W)]²) / t
 *   t=1 flat/slanted, t=2 gable
 * Ar = S×t×(L+2O)
 * Cost = Af·Pf + Aw·Pw + Ar·Pr
 *
 * Sample (Omni): slanted L=2 W=1.5 H=2.4 R=0.6 O=0.4
 * → Af=3, Aw=17.7, S≈2.477, Ar≈6.936
 */

import type { DiyShedCostResult, ShedRoofType } from './types';

export const SOURCE_NOTE =
  'Omni DIY Shed: floor/wall/roof areas from W,L,H,R,O; cost = area×price.';

export const DISCLAIMER =
  'Educational shed estimate. Local codes, openings, and hardware are not included.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

function constants(roofType: ShedRoofType): { c: number; t: number } {
  if (roofType === 'flat') return { c: 0, t: 1 };
  if (roofType === 'gable') return { c: 1, t: 2 };
  return { c: 1, t: 1 };
}

export function calculateDiyShedCost(input: {
  roofType: ShedRoofType;
  widthM: number;
  lengthM: number;
  wallHeightM: number;
  roofRiseM: number;
  overhangM: number;
  priceFloor: number | null;
  priceWall: number | null;
  priceRoof: number | null;
}): DiyShedCostResult {
  const { widthM: W, lengthM: L, wallHeightM: H, roofRiseM: R, overhangM: O } =
    input;
  if (!(W > 0) || !(L > 0) || !(H > 0)) {
    throw new Error('Width, length, and wall height must be positive');
  }
  if (R < 0 || O < 0) {
    throw new Error('Roof rise and overhang must be non-negative');
  }
  if (input.roofType !== 'flat' && !(R > 0)) {
    throw new Error('Roof rise must be positive for slanted and gable roofs');
  }

  const { c, t } = constants(input.roofType);
  const floorAreaM2 = L * W;
  const wallAreaM2 = 2 * (L + W) * H + W * R * c;
  const riseTerm = c * R * t * (1 + (2 * O) / W);
  const rafterSpanM =
    Math.sqrt((W + 2 * O) ** 2 + riseTerm ** 2) / t;
  const roofAreaM2 = rafterSpanM * t * (L + 2 * O);

  const costFloor =
    input.priceFloor === null ? null : floorAreaM2 * input.priceFloor;
  const costWall =
    input.priceWall === null ? null : wallAreaM2 * input.priceWall;
  const costRoof =
    input.priceRoof === null ? null : roofAreaM2 * input.priceRoof;
  const parts = [costFloor, costWall, costRoof].filter(
    (v): v is number => v !== null,
  );
  const totalCost = parts.length === 0 ? null : parts.reduce((a, b) => a + b, 0);

  return {
    rafterSpanM: round(rafterSpanM, 4),
    floorAreaM2: round(floorAreaM2, 4),
    wallAreaM2: round(wallAreaM2, 4),
    roofAreaM2: round(roofAreaM2, 4),
    costFloor: costFloor === null ? null : round(costFloor, 2),
    costWall: costWall === null ? null : round(costWall, 2),
    costRoof: costRoof === null ? null : round(costRoof, 2),
    totalCost: totalCost === null ? null : round(totalCost, 2),
    interpretation: `Floor ${round(floorAreaM2, 2)} m², walls ${round(wallAreaM2, 2)} m², roof ${round(roofAreaM2, 2)} m² (rafter ${round(rafterSpanM, 3)} m).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
