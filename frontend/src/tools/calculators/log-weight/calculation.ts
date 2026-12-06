/**
 * Log / board green weight (Omni Construction Log Weight).
 *
 * weight = density × volume × count
 *
 * Log volume — Huber's formula:
 *   dm = mid diameter, or (ds + dl) / 2 when mid omitted
 *   V = L × π × dm² / 4
 *
 * Board volume: V = thickness × width × length
 *
 * Stack mode: piece count ≈ (stackWidth × stackHeight) / piece cross-section.
 *
 * Prompt default: Alder red 736.8 kg/m³ (Omni 46 lb/ft³).
 */

import type { LogQuantityMode, LogWeightResult, LogWoodShape } from './types';

export const SOURCE_NOTE =
  "Omni log weight: Huber V=L·π·dm²/4; dm=(ds+dl)/2; mass=ρ·V·n. Green densities.";

export const DISCLAIMER =
  'Educational green-weight estimate. Moisture, bark, and voids change real mass.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function huberVolumeM3(
  lengthM: number,
  diameterSmallM: number,
  diameterLargeM: number,
  diameterMidM: number | null,
): number {
  const dm =
    diameterMidM !== null && diameterMidM > 0
      ? diameterMidM
      : (diameterSmallM + diameterLargeM) / 2;
  if (!(dm > 0)) throw new Error('Mid diameter must be positive');
  return lengthM * (Math.PI * dm * dm) / 4;
}

export function calculateLogWeight(input: {
  densityKgM3: number;
  shape: LogWoodShape;
  diameterSmallCm: number | null;
  diameterLargeCm: number | null;
  diameterMidCm: number | null;
  lengthM: number;
  boardThicknessCm: number | null;
  boardWidthCm: number | null;
  quantityMode: LogQuantityMode;
  quantity: number | null;
  stackWidthM: number | null;
  stackHeightM: number | null;
}): LogWeightResult {
  if (!(input.densityKgM3 > 0)) throw new Error('Density must be positive');
  if (!(input.lengthM > 0)) throw new Error('Length must be positive');

  let volumePerPieceM3: number;
  let crossSectionM2: number;

  if (input.shape === 'log') {
    if (
      input.diameterSmallCm === null ||
      input.diameterLargeCm === null ||
      !(input.diameterSmallCm > 0) ||
      !(input.diameterLargeCm > 0)
    ) {
      throw new Error('Small and large end diameters must be positive');
    }
    const ds = input.diameterSmallCm / 100;
    const dl = input.diameterLargeCm / 100;
    const dm =
      input.diameterMidCm !== null && input.diameterMidCm > 0
        ? input.diameterMidCm / 100
        : null;
    volumePerPieceM3 = huberVolumeM3(input.lengthM, ds, dl, dm);
    const mid = dm ?? (ds + dl) / 2;
    crossSectionM2 = (Math.PI * mid * mid) / 4;
  } else {
    if (
      input.boardThicknessCm === null ||
      input.boardWidthCm === null ||
      !(input.boardThicknessCm > 0) ||
      !(input.boardWidthCm > 0)
    ) {
      throw new Error('Board thickness and width must be positive');
    }
    const t = input.boardThicknessCm / 100;
    const w = input.boardWidthCm / 100;
    volumePerPieceM3 = t * w * input.lengthM;
    crossSectionM2 = t * w;
  }

  let pieceCount: number;
  if (input.quantityMode === 'count') {
    if (input.quantity === null || !(input.quantity > 0)) {
      throw new Error('Quantity must be positive');
    }
    pieceCount = input.quantity;
  } else {
    if (
      input.stackWidthM === null ||
      input.stackHeightM === null ||
      !(input.stackWidthM > 0) ||
      !(input.stackHeightM > 0)
    ) {
      throw new Error('Stack width and height must be positive');
    }
    pieceCount = (input.stackWidthM * input.stackHeightM) / crossSectionM2;
    if (!(pieceCount > 0)) throw new Error('Stack implies zero pieces');
  }

  const weightPerPieceKg = volumePerPieceM3 * input.densityKgM3;
  const totalVolumeM3 = volumePerPieceM3 * pieceCount;
  const totalWeightKg = weightPerPieceKg * pieceCount;

  return {
    densityKgM3: round(input.densityKgM3, 4),
    volumePerPieceM3: round(volumePerPieceM3, 6),
    weightPerPieceKg: round(weightPerPieceKg, 4),
    pieceCount: round(pieceCount, 4),
    totalVolumeM3: round(totalVolumeM3, 6),
    totalWeightKg: round(totalWeightKg, 4),
    interpretation: `${round(weightPerPieceKg, 2)} kg/piece · ${round(pieceCount, 2)} pcs → ${round(totalWeightKg, 2)} kg total.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
