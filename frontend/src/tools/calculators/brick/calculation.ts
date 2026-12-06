/**
 * Brick wall count (Omni construction brick calculator).
 *
 * Face cell with mortar: (l + t) × (h + t)
 * bricksNeeded = ceil( (L × H) / faceCell × layers )
 * totalBricks  = ceil( bricksNeeded × (1 + waste/100) )
 *
 * layers = 1 (single) or 2 (double / cavity both leaves).
 * Brick width (w) is recorded for takeoff context; face coverage uses l×h.
 *
 * Source: https://www.omnicalculator.com/construction/brick
 */

import type { BrickResult, LengthUnit, WallType } from './types';

export const SOURCE_NOTE =
  'bricks = ceil(wall area ÷ ((l+t)×(h+t)) × layers); total = ceil(bricks × (1 + waste%)). Double wall uses two layers.';

export const DISCLAIMER =
  'Educational masonry takeoff. Does not subtract openings, headers, or bond pattern extras. Confirm with a mason before ordering.';

export function lengthToMeters(value: number, unit: LengthUnit): number {
  switch (unit) {
    case 'm':
      return value;
    case 'cm':
      return value / 100;
    case 'mm':
      return value / 1000;
    case 'ft':
      return value * 0.3048;
    case 'in':
      return value * 0.0254;
    default:
      throw new Error('Invalid length unit');
  }
}

export function layersForWallType(wallType: WallType): number {
  return wallType === 'double' ? 2 : 1;
}

export function calculateBrick(input: {
  wallType: WallType;
  wallLengthM: number;
  wallHeightM: number;
  brickLengthM: number;
  brickHeightM: number;
  brickWidthM: number;
  mortarJointM: number;
  wastePercent: number;
  pricePerBrick: number | null;
}): BrickResult {
  if (!(input.wallLengthM > 0) || !(input.wallHeightM > 0)) {
    throw new Error('Wall length and height must be positive');
  }
  if (!(input.brickLengthM > 0) || !(input.brickHeightM > 0)) {
    throw new Error('Brick length and height must be positive');
  }
  if (!(input.brickWidthM > 0)) {
    throw new Error('Brick width must be positive');
  }
  if (!(input.mortarJointM >= 0)) {
    throw new Error('Mortar joint must be non-negative');
  }
  if (
    !(input.wastePercent >= 0) ||
    !(input.wastePercent <= 100) ||
    !Number.isFinite(input.wastePercent)
  ) {
    throw new Error('Waste percent must be between 0 and 100');
  }
  if (
    input.pricePerBrick !== null &&
    (!(input.pricePerBrick >= 0) || !Number.isFinite(input.pricePerBrick))
  ) {
    throw new Error('Price per brick must be non-negative');
  }

  const wallAreaM2 = input.wallLengthM * input.wallHeightM;
  const faceLengthM = input.brickLengthM + input.mortarJointM;
  const faceHeightM = input.brickHeightM + input.mortarJointM;
  if (!(faceLengthM > 0) || !(faceHeightM > 0)) {
    throw new Error('Brick face with mortar must be positive');
  }
  const brickFaceM2 = faceLengthM * faceHeightM;
  const layers = layersForWallType(input.wallType);
  const raw = (wallAreaM2 / brickFaceM2) * layers;
  const bricksNeeded = Math.ceil(raw - 1e-12);
  const totalBricks = Math.ceil(bricksNeeded * (1 + input.wastePercent / 100) - 1e-12);
  const totalCost =
    input.pricePerBrick === null
      ? null
      : Math.round(totalBricks * input.pricePerBrick * 100) / 100;

  return {
    wallAreaM2: Math.round(wallAreaM2 * 1000) / 1000,
    brickFaceM2: Math.round(brickFaceM2 * 1e6) / 1e6,
    layers,
    bricksNeeded,
    wastePercent: input.wastePercent,
    totalBricks,
    pricePerBrick: input.pricePerBrick,
    totalCost,
    interpretation: `${bricksNeeded.toLocaleString()} bricks needed (${layers} layer${layers === 1 ? '' : 's'}); ${totalBricks.toLocaleString()} with ${input.wastePercent}% waste${totalCost !== null ? `; materials ≈ ${totalCost.toLocaleString()}` : ''}.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
