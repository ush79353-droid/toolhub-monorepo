/**
 * Shiplap coverage (Omni construction reference).
 * boardArea = w × l; boardsPerM² = 1 / boardArea;
 * boards = ceil(projectArea × boardsPerM² × (1 + waste%/100 when enabled)).
 * Default waste when enabled: 5%.
 */

import type { ShiplapResult } from './types';

export const SOURCE_NOTE =
  'Boards = ceil(area / board area), with optional waste (default 5%). Openings subtract from wall area.';

export const DISCLAIMER =
  'Educational estimate. Rabbets/overlap and cuts may change real purchase counts.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateShiplap(input: {
  projectAreaM2: number;
  boardWidthCm: number;
  boardLengthCm: number;
  takeWaste: boolean;
  wastePercent: number;
  pricePerBoard: number | null;
  installPricePerM2: number | null;
}): ShiplapResult {
  if (!(input.projectAreaM2 > 0)) {
    throw new Error('Project area must be positive.');
  }
  if (!(input.boardWidthCm > 0) || !(input.boardLengthCm > 0)) {
    throw new Error('Board dimensions must be positive.');
  }
  if (input.takeWaste && !(input.wastePercent >= 0)) {
    throw new Error('Waste percent cannot be negative.');
  }

  const boardAreaM2 =
    (input.boardWidthCm / 100) * (input.boardLengthCm / 100);
  const boardsPerM2 = 1 / boardAreaM2;
  const wasteFactor = input.takeWaste
    ? 1 + input.wastePercent / 100
    : 1;
  const boards = Math.ceil(input.projectAreaM2 * boardsPerM2 * wasteFactor);

  const materialCost =
    input.pricePerBoard === null
      ? null
      : round(boards * input.pricePerBoard, 2);
  const installCost =
    input.installPricePerM2 === null
      ? null
      : round(input.projectAreaM2 * input.installPricePerM2, 2);
  const totalCost =
    materialCost === null && installCost === null
      ? null
      : round((materialCost ?? 0) + (installCost ?? 0), 2);

  return {
    projectAreaM2: round(input.projectAreaM2, 6),
    boardAreaM2: round(boardAreaM2, 6),
    boardsPerM2: round(boardsPerM2, 6),
    boards,
    materialCost,
    installCost,
    totalCost,
    interpretation: `${round(input.projectAreaM2, 2)} m² → ${boards} boards (${round(boardsPerM2, 3)} /m²${input.takeWaste ? `, +${input.wastePercent}% waste` : ''}).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
