import { calculateDecking, lengthToFeet } from './calculation';
import type {
  DeckingFieldErrors,
  DeckingInput,
  DeckingResult,
} from './types';

export interface DeckingValidation {
  isValid: boolean;
  errors: DeckingFieldErrors;
  result: DeckingResult | null;
}

function parseNumber(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) return { value: null, blank: false, invalid: true };
  return { value, blank: false, invalid: false };
}

export function validateDeckingInput(input: DeckingInput): DeckingValidation {
  const deckL = parseNumber(input.deckLength);
  const deckW = parseNumber(input.deckWidth);
  const boardW = parseNumber(input.boardWidth);
  const boardL = parseNumber(input.boardLength);
  const gap = parseNumber(input.gap);
  const boardPrice = parseNumber(input.boardPrice);
  const fastenerPrice = parseNumber(input.fastenerPackPrice);
  const other = parseNumber(input.otherCosts);

  if (
    deckL.blank &&
    deckW.blank &&
    boardW.blank &&
    boardL.blank
  ) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: DeckingFieldErrors = {};
  if (deckL.blank || deckL.invalid || deckL.value === null || deckL.value <= 0) {
    errors.deckLength = 'Enter a positive deck length.';
  }
  if (deckW.blank || deckW.invalid || deckW.value === null || deckW.value <= 0) {
    errors.deckWidth = 'Enter a positive deck width.';
  }
  if (boardW.blank || boardW.invalid || boardW.value === null || boardW.value <= 0) {
    errors.boardWidth = 'Enter a positive board width.';
  }
  if (boardL.blank || boardL.invalid || boardL.value === null || boardL.value <= 0) {
    errors.boardLength = 'Enter a positive board length.';
  }
  if (gap.blank || gap.invalid || gap.value === null || gap.value < 0) {
    errors.gap = 'Enter a non-negative board gap.';
  }
  if (boardPrice.invalid || (boardPrice.value !== null && boardPrice.value < 0)) {
    errors.boardPrice = 'Enter a non-negative board price, or leave blank.';
  }
  if (
    fastenerPrice.invalid ||
    (fastenerPrice.value !== null && fastenerPrice.value < 0)
  ) {
    errors.fastenerPackPrice =
      'Enter a non-negative fastener pack price, or leave blank.';
  }
  if (other.invalid || (other.value !== null && other.value < 0)) {
    errors.otherCosts = 'Enter a non-negative other cost, or leave blank.';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const boardWidthFt = lengthToFeet(
      input.squareProfiles ? boardW.value! : boardW.value!,
      input.boardUnit,
    );
    const result = calculateDecking({
      deckLengthFt: lengthToFeet(deckL.value!, input.deckUnit),
      deckWidthFt: lengthToFeet(deckW.value!, input.deckUnit),
      boardWidthFt,
      boardLengthFt: lengthToFeet(boardL.value!, input.boardUnit),
      gapFt: lengthToFeet(gap.value!, input.gapUnit),
      fastenerType: input.fastenerType,
      boardPrice: boardPrice.blank ? null : boardPrice.value,
      fastenerPackPrice: fastenerPrice.blank ? null : fastenerPrice.value,
      otherCosts: other.blank ? 0 : other.value!,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not calculate decking.',
      },
      result: null,
    };
  }
}
