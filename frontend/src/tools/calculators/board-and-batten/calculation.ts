/**
 * Board-and-batten wall siding estimator (Omni construction worksheet).
 *
 * boards = ceil(effectiveWidth / (boardWidth + boardSpacing))
 * battens = max(0, boards − 1)   // Omni corridor example (one edge open)
 * boardMaterial = boards × height
 * battenMaterial = battens × height
 * furringRows = floor(height / OC) + 1
 * furringMaterial = furringRows × width
 * trimMaterial = trimCount × width
 *
 * Omni fixture: wall 3×5 m, board 5 cm, spacing 8 cm → 24 boards, 23 battens,
 * board/batten material 120 m / 115 m; default trims 2 → 6 m.
 *
 * Source: https://www.omnicalculator.com/construction/board-and-batten
 */

import type { BoardAndBattenResult, LengthUnit } from './types';

export const SOURCE_NOTE =
  'Boards = ceil(width / (board width + spacing)); battens = boards − 1; material lengths = count × wall height. Furring rows = floor(height / OC) + 1; trim length = trim count × wall width.';

export const DISCLAIMER =
  'Educational siding worksheet. Buy extra material for waste and cuts. Opening subtraction is a simplified width/area allowance, not a full elevation takeoff.';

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

export function countBoards(
  wallWidthM: number,
  boardWidthM: number,
  spacingM: number,
): number {
  if (!(wallWidthM > 0) || !(boardWidthM > 0) || !(spacingM >= 0)) {
    throw new Error('Invalid board layout inputs');
  }
  const pitch = boardWidthM + spacingM;
  if (!(pitch > 0)) throw new Error('Board pitch must be positive');
  return Math.ceil(wallWidthM / pitch - 1e-12);
}

export function countBattens(boards: number): number {
  return Math.max(0, boards - 1);
}

export function countFurringRows(heightM: number, ocM: number): number {
  if (!(heightM > 0) || !(ocM > 0)) {
    throw new Error('Invalid furring inputs');
  }
  return Math.floor(heightM / ocM) + 1;
}

export function calculateBoardAndBatten(input: {
  wallWidthM: number;
  wallHeightM: number;
  boardWidthM: number;
  spacingM: number;
  doorCount: number;
  doorWidthM: number;
  doorHeightM: number;
  windowCount: number;
  windowWidthM: number;
  windowHeightM: number;
  furringOcM: number;
  trimCount: number;
}): BoardAndBattenResult {
  const openingWidthM =
    input.doorCount * input.doorWidthM +
    input.windowCount * input.windowWidthM;
  const openingAreaM2 =
    input.doorCount * input.doorWidthM * input.doorHeightM +
    input.windowCount * input.windowWidthM * input.windowHeightM;
  const wallAreaM2 = input.wallWidthM * input.wallHeightM;
  const netAreaM2 = Math.max(0, wallAreaM2 - openingAreaM2);
  const effectiveWidthM = Math.max(0, input.wallWidthM - openingWidthM);

  if (!(effectiveWidthM > 0)) {
    throw new Error('Openings remove the entire wall width');
  }

  const boards = countBoards(
    effectiveWidthM,
    input.boardWidthM,
    input.spacingM,
  );
  const battens = countBattens(boards);
  const furringRows = countFurringRows(input.wallHeightM, input.furringOcM);
  const boardMaterialM = boards * input.wallHeightM;
  const battenMaterialM = battens * input.wallHeightM;
  const furringMaterialM = furringRows * input.wallWidthM;
  const trimMaterialM = input.trimCount * input.wallWidthM;

  return {
    wallAreaM2: Math.round(wallAreaM2 * 1000) / 1000,
    openingAreaM2: Math.round(openingAreaM2 * 1000) / 1000,
    netAreaM2: Math.round(netAreaM2 * 1000) / 1000,
    boards,
    battens,
    furringRows,
    trimCount: input.trimCount,
    boardMaterialM: Math.round(boardMaterialM * 1000) / 1000,
    battenMaterialM: Math.round(battenMaterialM * 1000) / 1000,
    furringMaterialM: Math.round(furringMaterialM * 1000) / 1000,
    trimMaterialM: Math.round(trimMaterialM * 1000) / 1000,
    interpretation: `${boards} boards / ${battens} battens; board material ${boardMaterialM.toFixed(1)} m, battens ${battenMaterialM.toFixed(1)} m; ${furringRows} furring rows (${furringMaterialM.toFixed(1)} m); trim ${trimMaterialM.toFixed(1)} m.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
