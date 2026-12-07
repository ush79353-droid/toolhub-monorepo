/**
 * Board foot (Omni Board Foot Calculator).
 * BF per board = thickness(in) × width(in) × length(ft) / 12
 *             = thickness(in) × width(in) × length(in) / 144
 * Total BF = BF × board count; cost = total BF × PKR/BF
 * Sample: 5 × 1.25×10×8 ft → 41.666… BF
 */

import type { BoardFootResult } from './types';

export const SOURCE_NOTE =
  'Omni board foot: BF=T×W×L_ft/12 (=T×W×L_in/144); total=BF×count.';

export const DISCLAIMER =
  'Educational lumber volume estimate. Nominal vs dressed sizes may differ.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateBoardFoot(input: {
  boardCount: number;
  thicknessIn: number;
  widthIn: number;
  lengthIn: number;
  pricePerBfPkr?: number;
}): BoardFootResult {
  if (
    !(input.boardCount > 0) ||
    !Number.isInteger(input.boardCount)
  ) {
    throw new Error('Board count must be a positive whole number.');
  }
  if (!(input.thicknessIn > 0) || !(input.widthIn > 0) || !(input.lengthIn > 0)) {
    throw new Error('Thickness, width, and length must be positive.');
  }

  const boardFeetPerBoard =
    (input.thicknessIn * input.widthIn * input.lengthIn) / 144;
  const totalBoardFeet = boardFeetPerBoard * input.boardCount;
  const pricePerBfPkr =
    input.pricePerBfPkr !== undefined && input.pricePerBfPkr >= 0
      ? input.pricePerBfPkr
      : null;
  const totalCostPkr =
    pricePerBfPkr === null ? null : round(totalBoardFeet * pricePerBfPkr, 2);

  return {
    boardCount: input.boardCount,
    lengthIn: round(input.lengthIn, 6),
    boardFeetPerBoard: round(boardFeetPerBoard, 6),
    totalBoardFeet: round(totalBoardFeet, 6),
    pricePerBfPkr,
    totalCostPkr,
    interpretation: `${round(totalBoardFeet, 3)} BF${
      totalCostPkr === null ? '' : ` · ${totalCostPkr} PKR`
    }.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
