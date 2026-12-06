/**
 * Decking boards and fasteners (Omni construction decking calculator).
 *
 * boards = ceil( deckArea / boardFaceArea × 1.1 )
 *   boardFaceArea uses board length × board width (gap is recorded for layout
 *   notes; Omni’s published count example uses face area + 10% waste).
 * screws/nails = ceil(3.5 × deckAreaFt2)
 * hidden clips  = ceil(1.75 × deckAreaFt2)
 *
 * Omni fixture: 20×13 ft deck, 8 ft × 6 in board → 72 boards; screws 910.
 *
 * Source: https://www.omnicalculator.com/construction/decking
 */

import type { DeckingResult, FastenerType, LengthUnit } from './types';

export const SOURCE_NOTE =
  'Omni: boards = ceil(deck area ÷ board face area × 1.1); screws/nails = ceil(3.5 × deck ft²); hidden clips = ceil(1.75 × deck ft²).';

export const DISCLAIMER =
  'Educational flooring takeoff. Substructure, railings, and labor are not included. Confirm pack sizes before buying fasteners.';

export const WASTE_FACTOR = 1.1;
export const SCREWS_PER_FT2 = 3.5;
export const HIDDEN_PER_FT2 = 1.75;

export function lengthToFeet(value: number, unit: LengthUnit): number {
  switch (unit) {
    case 'ft':
      return value;
    case 'in':
      return value / 12;
    case 'm':
      return value / 0.3048;
    case 'cm':
      return value / 30.48;
    case 'mm':
      return value / 304.8;
    default:
      throw new Error('Invalid length unit');
  }
}

export function countBoards(
  deckAreaFt2: number,
  boardAreaFt2: number,
): number {
  if (!(deckAreaFt2 > 0) || !(boardAreaFt2 > 0)) {
    throw new Error('Deck and board areas must be positive');
  }
  return Math.ceil((deckAreaFt2 / boardAreaFt2) * WASTE_FACTOR - 1e-12);
}

export function countFasteners(
  deckAreaFt2: number,
  type: FastenerType,
): number {
  if (!(deckAreaFt2 > 0)) throw new Error('Deck area must be positive');
  const rate = type === 'hidden' ? HIDDEN_PER_FT2 : SCREWS_PER_FT2;
  return Math.ceil(rate * deckAreaFt2 - 1e-12);
}

export function calculateDecking(input: {
  deckLengthFt: number;
  deckWidthFt: number;
  boardWidthFt: number;
  boardLengthFt: number;
  gapFt: number;
  fastenerType: FastenerType;
  boardPrice: number | null;
  fastenerPackPrice: number | null;
  otherCosts: number;
}): DeckingResult {
  if (!(input.deckLengthFt > 0) || !(input.deckWidthFt > 0)) {
    throw new Error('Deck length and width must be positive');
  }
  if (!(input.boardWidthFt > 0) || !(input.boardLengthFt > 0)) {
    throw new Error('Board width and length must be positive');
  }
  if (!(input.gapFt >= 0)) {
    throw new Error('Board gap must be non-negative');
  }

  const deckAreaFt2 = input.deckLengthFt * input.deckWidthFt;
  // Omni published example uses nominal board face (length × width), then 10% waste.
  const boardAreaFt2 = input.boardLengthFt * input.boardWidthFt;
  const boards = countBoards(deckAreaFt2, boardAreaFt2);
  const fasteners = countFasteners(deckAreaFt2, input.fastenerType);
  const boardsCost =
    input.boardPrice === null
      ? null
      : Math.round(boards * input.boardPrice * 100) / 100;
  const fastenersCost =
    input.fastenerPackPrice === null
      ? null
      : Math.round(input.fastenerPackPrice * 100) / 100;
  const totalCost =
    boardsCost === null && fastenersCost === null && input.otherCosts === 0
      ? null
      : Math.round(
          ((boardsCost ?? 0) + (fastenersCost ?? 0) + input.otherCosts) * 100,
        ) / 100;

  return {
    deckAreaFt2: Math.round(deckAreaFt2 * 1000) / 1000,
    boardAreaFt2: Math.round(boardAreaFt2 * 1000) / 1000,
    boards,
    fasteners,
    fastenerType: input.fastenerType,
    boardsCost,
    fastenersCost,
    otherCosts: input.otherCosts,
    totalCost,
    interpretation: `${boards} boards (incl. 10% waste) and ${fasteners} ${input.fastenerType} for ${deckAreaFt2.toFixed(1)} ft²${totalCost !== null ? `; total ≈ PKR ${totalCost.toLocaleString()}` : ''}.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
