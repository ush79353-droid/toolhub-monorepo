/**
 * French drain gravel, pipe, and fabric (Omni Construction French Drain).
 *
 * Gravel: V = w×d×Lt − π(Do/2)²×Lp   (when perforated pipe present)
 * Pipe length along slope: Lp = √(Lt² + (Lt×s)²)
 *   s = 0.125/12 for 3–6″ pipes (Omni in/ft → dimensionless)
 * Purchase pipes: ceil(Lp / standard length)
 *
 * Fabric (prompt modes):
 * - none: 0
 * - entire trench: Lt × (w + 2d + overlap)
 * - around pipe: π×Do×Lp
 * - top of gravel: Lt × w
 *
 * Omni sample: 10″×1′×20′ trench, Sch40 4.5″ OD → ~14.5 ft³ gravel ≈ 0.410 m³.
 */

import type { FabricMode, FrenchDrainResult } from './types';

export const SOURCE_NOTE =
  'Omni French drain: gravel = trench − pipe cylinder; Lp uses min slope 0.125 in/ft for 4″.';

export const DISCLAIMER =
  'Educational takeoff only. Slope, local code, and fabric wrap practice may differ.';

/** Dimensionless slope for 3–6″ perforated pipe (0.125 in per ft). */
export const SLOPE_3_TO_6_IN = 0.125 / 12;

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function pipeLengthAlongSlope(trenchLengthM: number, slope = SLOPE_3_TO_6_IN): number {
  return Math.sqrt(
    trenchLengthM * trenchLengthM +
      (trenchLengthM * slope) * (trenchLengthM * slope),
  );
}

export function fabricAreaM2(input: {
  fabric: FabricMode;
  trenchLengthM: number;
  widthM: number;
  depthM: number;
  odM: number;
  pipeLengthM: number;
  overlapM: number;
}): number {
  if (input.fabric === 'none') return 0;
  if (input.fabric === 'top') return input.trenchLengthM * input.widthM;
  if (input.fabric === 'around_pipe') {
    return Math.PI * input.odM * input.pipeLengthM;
  }
  // entire trench wrap: bottom + two walls + overlap
  const perimeter =
    input.widthM + 2 * input.depthM + input.overlapM;
  return input.trenchLengthM * perimeter;
}

export function calculateFrenchDrain(input: {
  withPerforatedPipe: boolean;
  fabric: FabricMode;
  trenchWidthCm: number;
  trenchDepthCm: number;
  trenchLengthM: number;
  outsideDiameterCm: number;
  standardPipeLengthM: number;
  gravelWastePercent: number;
  fabricOverlapCm: number;
}): FrenchDrainResult {
  if (!(input.trenchWidthCm > 0) || !(input.trenchDepthCm > 0)) {
    throw new Error('Trench width and depth must be positive');
  }
  if (!(input.trenchLengthM > 0)) {
    throw new Error('Trench length must be positive');
  }
  if (!(input.gravelWastePercent >= 0)) {
    throw new Error('Waste cannot be negative');
  }

  const widthM = input.trenchWidthCm / 100;
  const depthM = input.trenchDepthCm / 100;
  const trenchVolumeM3 = widthM * depthM * input.trenchLengthM;

  let pipeLengthM = 0;
  let pipeVolumeM3 = 0;
  let pipesNeeded: number | null = null;
  const odM = input.outsideDiameterCm / 100;

  if (input.withPerforatedPipe) {
    if (!(input.outsideDiameterCm > 0)) {
      throw new Error('Outside diameter must be positive');
    }
    if (!(input.standardPipeLengthM > 0)) {
      throw new Error('Standard pipe length must be positive');
    }
    if (input.outsideDiameterCm >= input.trenchWidthCm) {
      throw new Error('Pipe OD must be smaller than trench width');
    }
    pipeLengthM = pipeLengthAlongSlope(input.trenchLengthM);
    pipeVolumeM3 = Math.PI * (odM / 2) ** 2 * pipeLengthM;
    pipesNeeded = Math.ceil(pipeLengthM / input.standardPipeLengthM);
  }

  const gravelBase = Math.max(0, trenchVolumeM3 - pipeVolumeM3);
  const gravelVolumeM3 =
    gravelBase * (1 + input.gravelWastePercent / 100);

  const fabricArea = fabricAreaM2({
    fabric: input.fabric,
    trenchLengthM: input.trenchLengthM,
    widthM,
    depthM,
    odM,
    pipeLengthM: input.withPerforatedPipe ? pipeLengthM : 0,
    overlapM: input.fabricOverlapCm / 100,
  });

  return {
    trenchVolumeM3: round(trenchVolumeM3, 6),
    gravelVolumeM3: round(gravelVolumeM3, 6),
    pipeLengthM: round(pipeLengthM, 6),
    pipesNeeded,
    fabricAreaM2: round(fabricArea, 6),
    outsideDiameterCm: round(input.outsideDiameterCm, 4),
    interpretation: `Gravel ${round(gravelVolumeM3, 3)} m³; trench ${round(trenchVolumeM3, 3)} m³${
      pipesNeeded === null
        ? ''
        : `; pipe ${round(pipeLengthM, 3)} m → ${pipesNeeded} pcs`
    }.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
